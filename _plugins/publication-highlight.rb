require 'cgi'

module Jekyll
  module PublicationHighlight
    def publication_highlight(value, terms)
      return value if value.nil? || terms.nil?

      highlights = terms.to_s.split('|').map(&:strip).reject(&:empty?).uniq
      return value if highlights.empty?

      # Prefer the longest phrase when two highlights overlap.
      pattern = Regexp.union(highlights.sort_by { |term| -term.length })
      value.to_s.gsub(pattern) do |match|
        %(<span class="publication-highlight">#{CGI.escapeHTML(match)}</span>)
      end
    end
  end
end

Liquid::Template.register_filter(Jekyll::PublicationHighlight)
