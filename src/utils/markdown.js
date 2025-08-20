import { Marked } from 'marked';
import { markedHighlight } from 'marked-highlight';
import markdownItContainer from 'markdown-it-container';
import markdownIt from 'markdown-it';
import mdItHljs from 'markdown-it-highlightjs';

import hljs from 'highlight.js';

const useMarked = () => {
  const marked = new Marked(
    markedHighlight({
      langPrefix: 'hljs language-',
      highlight(code, lang, info) {
        const language = hljs.getLanguage(lang) ? lang : 'plaintext';
        return hljs.highlight(code, { language }).value;
      },
    })
  );

  marked.use({
    breaks: true,
  });
  return marked;
};

const useMarkdownIt = () => {
  const md = markdownIt({
    html: true,
    breaks: true,
  });
  md.use(markdownItContainer, 'info', {
    render: function (tokens, idx) {
      if (tokens[idx].nesting === 1) {
        return '<div class="info">\n';
      } else {
        return '</div>\n';
      }
    },
  })
    .use(markdownItContainer, 'template', {
      render: function (tokens, idx) {
        if (tokens[idx].nesting === 1) {
          return '<div class="md-template">\n';
        } else {
          return '</div>\n';
        }
      },
    })
    .use(markdownItContainer, 'example', {
      render: function (tokens, idx) {
        if (tokens[idx].nesting === 1) {
          return '<div class="md-example">\n';
        } else {
          return '</div>\n';
        }
      },
    })
    .use(mdItHljs);
  return md;
};

export { useMarked, useMarkdownIt };
