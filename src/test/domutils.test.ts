// @vitest-environment node
import { createRequire } from 'node:module';
import { describe, expect, it } from 'vitest';

// Docusaurus loads these libraries in Node during the build. All of them share the one
// domutils that package.json resolves and patches.
const require = createRequire(import.meta.url);
const { load } = require('cheerio');
const RenderKid = require('renderkid');

describe('domutils', () => {
  it('lets cheerio select, traverse and serialise', () => {
    const $ = load('<ul><li class="a">one</li><li>two</li></ul>');

    expect($('li.a').next().text()).toBe('two');
    expect($('ul > li:first-child, li:last-child').length).toBe(2);
    expect($('ul').children().first().parent().html()).toBe('<li class="a">one</li><li>two</li>');
  });

  it('lets renderkid style and render a document', () => {
    const renderer = new RenderKid();
    renderer.style({ 'item:first-child': { display: 'block' } });

    expect(renderer.render('<item>one</item>', false)).toContain('one');
  });

  it('extracts text from a deeply nested document', () => {
    const depth = 100_000;
    const $ = load(`${'<i>'.repeat(depth)}deep${'</i>'.repeat(depth)}`, null, false);

    expect($.text()).toBe('deep');
  });
});
