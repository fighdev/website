// 🤖 Eleventy builds src/ into docs/, which is committed and served by
// GitHub Pages as plain static files (.nojekyll skips its Jekyll pass).
//
// htmlTemplateEngine is OFF, and that is load-bearing: the page documents
// figh, so it is full of {{ }} that Liquid or Nunjucks would happily
// interpolate into nothing. figh's own manual must not be eaten by a
// template engine — there is a lesson about escaping in there somewhere.
export default function (eleventyConfig) {
  eleventyConfig.addPassthroughCopy("src/site.css");
  eleventyConfig.addPassthroughCopy("src/favicon.svg");
  eleventyConfig.addPassthroughCopy("src/fonts");
  eleventyConfig.addPassthroughCopy("src/CNAME");
  eleventyConfig.addPassthroughCopy("src/.nojekyll");
  return {
    dir: { input: "src", output: "docs" },
    htmlTemplateEngine: false,
    markdownTemplateEngine: false,
  };
}
