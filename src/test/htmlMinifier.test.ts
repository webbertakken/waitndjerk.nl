// @vitest-environment node
import { getHtmlMinifier } from '@docusaurus/bundler';
import { describe, expect, it } from 'vitest';

describe('HTML minifier of the build', () => {
  it('minifies a page and keeps what React hydrates against', async () => {
    const page =
      '<!DOCTYPE html><p class="b a" id="">a<!-- -->b</p><script>/* note */ window.x = 1;</script>';
    const minifier = await getHtmlMinifier({ type: 'terser' });

    const { code } = await minifier.minify(page);

    expect(code).toBe(
      '<!doctype html><p class="b a" id="">a<!-- -->b</p><script>window.x=1</script>',
    );
  });
});
