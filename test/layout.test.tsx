// A page's share image: named on the page, it reaches the head as og:image.
import { test } from "node:test";
import assert from "node:assert/strict";
import { Layout } from "../src/layout";
import { site } from "../src/site";

const page = { path: "/services", title: "Services", description: "What we do." };
const shared = { ...page, image: "/images/share/services.jpg" };

test("a page with an image has og:image at the site's address and the large card; with no image or no address it has neither", (t) => {
  const url = site.url;
  t.after(() => { site.url = url; });
  site.url = "https://example.com";
  const withImage = String(<Layout page={shared} />);
  assert.match(withImage, /<meta property="og:image" content="https:\/\/example\.com\/images\/share\/services\.jpg"/);
  assert.match(withImage, /<meta name="twitter:card" content="summary_large_image"/);
  assert.doesNotMatch(String(<Layout page={page} />), /og:image|twitter:card/);
  site.url = "";
  assert.doesNotMatch(String(<Layout page={shared} />), /og:image|twitter:card/);
});

test("the offer at the top goes to the form: down the page on a lander, to the homepage's form from any other page", () => {
  assert.match(String(<Layout page={{ ...page, path: "/" }} />), /<a href="#quote" class="block bg-gold/);
  assert.match(String(<Layout page={{ ...page, path: "/offer" }} />), /<a href="#quote" class="block bg-gold/);
  assert.match(String(<Layout page={page} />), /<a href="\/#quote" class="block bg-gold/);
});
