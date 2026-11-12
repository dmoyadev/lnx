<script setup lang="ts">
import colors from './tokens/colors.scss?raw';
import typography from './tokens/typography.scss?raw';
</script>

# Bobcat theme

A cold, light blue palette. It's the theme these docs use by default.

## Usage
Set it in the `data-theme` attribute of your `html` tag:

```html
<html data-theme="bobcat">
```

## Tokens
A theme only sets the brand colors and the fonts. Everything else comes from the [base tokens](/themes/base/), shared by every theme.

The fonts aren't loaded by `base.css`: import `lnxjs-components/dist/fonts.css` to load them from Google Fonts, or host them yourself.

### Colors
<TokenPreview :source="colors" />

::: details SCSS source
<<< ./tokens/colors.scss
:::

### Typography
<TokenPreview :source="typography" />

::: details SCSS source
<<< ./tokens/typography.scss
:::
