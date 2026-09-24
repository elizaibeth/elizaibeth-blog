#!/usr/bin/env ruby

require "fileutils"
require "json"
require "nokogiri"
require "optparse"
require "date"
require "uri"

ARCHIVE_HOST = "www.elizaibeth.com"
CONTENT_TAGS = %w[
  a b blockquote br caption code del div em figcaption figure h1 h2 h3 h4
  h5 h6 hr i iframe img li ol p pre s strong table tbody td th thead tr ul
].freeze
DANGEROUS_TAGS = %w[button embed form input ins noscript object param script style].freeze

options = {
  content_dir: "content/posts/archive",
  asset_dir: "static/images/archive",
  asset_manifest: nil
}

OptionParser.new do |parser|
  parser.banner = "Usage: scripts/import_wayback.rb [options] DOWNLOAD_MANIFEST"
  parser.on("--content-dir DIR") { |value| options[:content_dir] = value }
  parser.on("--asset-dir DIR") { |value| options[:asset_dir] = value }
  parser.on("--asset-manifest FILE") { |value| options[:asset_manifest] = value }
end.parse!

manifest_path = ARGV.fetch(0) do
  warn "Missing download manifest"
  exit 1
end

def normalized_url(value)
  value.to_s
    .sub(%r{^https?://}, "")
    .sub(%r{^elizaibeth\.com/}, "#{ARCHIVE_HOST}/")
    .sub(":80/", "/")
    .sub(/[?#].*$/, "")
end

def toml_string(value)
  JSON.generate(value.to_s, ascii_only: false)
end

def local_path(source_key)
  "/#{source_key.sub(%r{^#{Regexp.escape(ARCHIVE_HOST)}/}, "")}"
end

def post_date(source_key, document)
  if (match = source_key.match(%r{/(\d{4})/(\d{2})/(\d{2})/}))
    return match.captures.join("-")
  end

  text = document.at_css(".release-date")&.text.to_s
  parsed = Date.parse(text)
  parsed.strftime("%Y-%m-%d")
rescue Date::Error
  raise "Could not determine publication date for #{source_key}"
end

def matching_link(document, source_key)
  links = document.css("a[href]").select do |link|
    normalized_url(link["href"]) == source_key
  end

  links.find { |link| link["rel"].to_s.split.include?("bookmark") } ||
    links.find { |link| link.at_css("h1, h2, h3") } ||
    links.first
end

def post_wrapper(link)
  link.ancestors.find do |node|
    classes = node["class"].to_s.split
    node.name == "article" ||
      (classes & %w[post-wrapper post mpart art-post-inner]).any?
  end
end

def content_node(wrapper)
  return wrapper.at_css(".entry-content") if wrapper.name == "article"
  return wrapper.at_css(".post") if wrapper["class"].to_s.split.include?("post-wrapper")

  wrapper.at_css(".art-postcontent") ||
    wrapper.at_css(".entry .rounded-corners") ||
    wrapper.at_css(".entry") ||
    wrapper.at_css(".homeentry")
end

def remove_archive_chrome!(node)
  node.css(".crayon-syntax").each do |syntax|
    plain = syntax.at_css("textarea.crayon-plain")
    next unless plain

    pre = Nokogiri::XML::Node.new("pre", node.document)
    code = Nokogiri::XML::Node.new("code", node.document)
    code.content = plain.text
    pre.add_child(code)
    syntax.replace(pre)
  end

  selectors = [
    ".kk-star-ratings",
    ".related_post", ".related_post_title", ".shareaholic-like-buttonset",
    ".shareaholic-share-buttons-container", ".shr-publisher-20336",
    ".shr-publisher-1293", ".more-link", ".postmetadata", ".social"
  ]
  node.css(selectors.join(", ")).remove
  node.css('a[href*="shareaholic.com"], [id*="shareaholic"], [class*="shareaholic"]').each do |element|
    element.ancestors.find { |ancestor| ancestor.name == "li" }&.remove || element.remove
  end
  node.css('a[href*="refer.istockphoto.com"], img[src*="traffic_record.php"]').each do |element|
    element.ancestors.find { |ancestor| %w[p li div].include?(ancestor.name) }&.remove || element.remove
  end
  node.css("div").reverse_each do |element|
    text = element.text.gsub(/\s+/, " ").strip
    next unless element.css("a").any? && (text.start_with?("«") || text.end_with?("»"))

    element.remove
  end
  node.css("[class]").each do |element|
    element.remove if element["class"].to_s.split.any? { |name| name.start_with?("st_") }
  end
  node.css(DANGEROUS_TAGS.join(", ")).remove
  node.xpath(".//comment()").remove

  node.css("h2, h3, h4").each do |heading|
    next unless heading.text.strip.match?(/^Related posts?:?$/i)

    related_list = heading.next_element
    next unless related_list&.name == "ul" || related_list&.name == "ol"

    related_list.remove
    heading.remove
  end
end

def safe_url(value, source_key)
  return nil if value.nil? || value.strip.empty?

  value = value.strip
  value = value.sub(%r{^https?://(?:www\.)?elizaibeth\.com(?::80)?}, "")
  value = "https:#{value}" if value.start_with?("//")
  return value if value.start_with?("/", "#", "mailto:")

  uri = URI.parse(value)
  return value if %w[http https].include?(uri.scheme)

  nil
rescue URI::InvalidURIError
  warn "Dropping invalid URL #{value.inspect} from #{source_key}"
  nil
end

def sanitize!(node, source_key, asset_dir, assets)
  remove_archive_chrome!(node)
  node.css("a[href]").each do |link|
    href = safe_url(link["href"], source_key)
    next unless href&.match?(%r{^/wp-content/uploads/})

    link["data-archived-upload"] = link.at_css("img") ? "image" : "file"
  end

  descendants = []
  node.traverse { |descendant| descendants << descendant }
  descendants.reverse_each do |element|
    next unless element.element?

    unless CONTENT_TAGS.include?(element.name)
      element.replace(element.children)
      next
    end

    attributes = case element.name
                 when "a" then %w[href title data-archived-upload]
                 when "img" then %w[src alt title width height]
                 when "iframe" then %w[src title width height allow allowfullscreen]
                 else []
                 end
    element.attribute_nodes.each do |attribute|
      element.remove_attribute(attribute.name) unless attributes.include?(attribute.name)
    end

    if element.name == "a"
      href = safe_url(element["href"], source_key)
      if href&.match?(%r{^/wp-content/uploads/})
        recovered_image = element.at_css('img[src^="/images/archive/"]')
        href = recovered_image&.[]("src")
      end
      href ? element["href"] = href : element.remove_attribute("href")
    elsif %w[img iframe].include?(element.name)
      attribute = "src"
      source = safe_url(element[attribute], source_key)
      if element.name == "img" && source&.match?(%r{^/wp-content/uploads/})
        archived_source = source.split(/[?#]/, 2).first
        relative = archived_source.sub(%r{^/wp-content/uploads/}, "")
        destination = File.join(asset_dir, relative)
        assets[archived_source] ||= destination
        unless File.size?(destination)
          unavailable = Nokogiri::XML::Node.new("em", node.document)
          description = element["alt"].to_s.strip
          unavailable.content = description.empty? ? "Archived image unavailable" : "Archived image unavailable: #{description}"
          element.replace(unavailable)
          next
        end
        source = "/images/archive/#{relative}"
        element["loading"] = "lazy"
      end
      source ? element[attribute] = source.sub(%r{^http://}, "https://") : element.remove
    end
  end

  node.css("span").each { |span| span.replace(span.children) }
  node.css('a[data-archived-upload="file"]:not([href])').each do |link|
    note = Nokogiri::XML::Node.new("em", node.document)
    note.content = " (archived file unavailable)"
    link.add_next_sibling(note)
  end
  node.css("a:not([href])").each do |link|
    link.replace(link.children)
  end
  node.css("a[data-archived-upload]").each { |link| link.remove_attribute("data-archived-upload") }
  node.css("p, div").each do |element|
    element.remove if element.text.strip.empty? && element.css("img, iframe, hr").empty?
  end
  node.css("ul, ol").each do |element|
    element.remove if element.text.strip.empty? && element.css("img, iframe").empty?
  end
end

def post_title(link, wrapper, document)
  title = wrapper.at_css(".entry-title")&.text ||
    link&.at_css("h1, h2, h3")&.text ||
    link&.text
  title = title.to_s.gsub(/\s+/, " ").strip
  return title unless title.empty?

  document.at_css("title")&.text.to_s.sub(/\s*[|\-]\s*elizaibeth\s*$/i, "").strip
end

def taxonomy(wrapper, relationship)
  wrapper.css("a[rel]").select do |link|
    relationship == :category ? link["rel"].to_s == "category tag" : link["rel"].to_s == "tag"
  end.map { |link| link.text.gsub(/\s+/, " ").strip }.reject(&:empty?).uniq
end

def front_matter(post)
  lines = [
    "+++",
    "date = #{toml_string(post[:date])}",
    "draft = false",
    "title = #{toml_string(post[:title])}",
    "url = #{toml_string(post[:url])}",
    "archive_url = #{toml_string(post[:archive_url])}"
  ]
  lines << "categories = [#{post[:categories].map { |item| toml_string(item) }.join(", ")}]" unless post[:categories].empty?
  lines << "tags = [#{post[:tags].map { |item| toml_string(item) }.join(", ")}]" unless post[:tags].empty?
  lines << "+++"
  lines.join("\n")
end

FileUtils.mkdir_p(options[:content_dir])
posts = []
assets = {}
failures = []
skipped = []

File.foreach(manifest_path, chomp: true) do |line|
  archive_url, html_path, source_key, = line.split("\t")
  unless File.size?(html_path)
    failures << "Missing capture: #{source_key}"
    next
  end

  document = Nokogiri::HTML(File.binread(html_path))
  link = matching_link(document, source_key)
  wrapper = link && post_wrapper(link)
  content = wrapper && content_node(wrapper)
  unless link && wrapper && content
    failures << "Could not extract: #{source_key}"
    next
  end

  body = content.dup
  sanitize!(body, source_key, options[:asset_dir], assets)
  if body.text.strip.empty? && body.css("img, iframe").empty?
    skipped << source_key
    next
  end
  date = post_date(source_key, document)
  slug = source_key.sub(%r{^#{Regexp.escape(ARCHIVE_HOST)}/}, "").sub(%r{/$}, "").split("/").last
  output_path = File.join(options[:content_dir], "#{date}-#{slug}.md")
  post = {
    archive_url: archive_url.sub("id_/", "/"),
    categories: taxonomy(wrapper, :category),
    date: date,
    tags: source_key.match?(%r{/\d{4}/\d{2}/\d{2}/}) ? taxonomy(wrapper, :tag) : [],
    title: post_title(link, wrapper, document),
    url: local_path(source_key)
  }
  File.write(output_path, "#{front_matter(post)}\n\n#{body.inner_html.strip}\n")
  posts << output_path
end

if options[:asset_manifest]
  FileUtils.mkdir_p(File.dirname(options[:asset_manifest]))
  File.open(options[:asset_manifest], "w") do |file|
    assets.sort.each { |source, destination| file.puts [source, destination].join("\t") }
  end
end

puts "Imported #{posts.size} posts, skipped #{skipped.size} empty captures, and found #{assets.size} local image references."
failures.each { |failure| warn failure }
exit 1 unless failures.empty?
