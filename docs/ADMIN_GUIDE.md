# Admin Guide

## Login As Admin

1. Set `ADMIN_PANEL_EMAIL` and `ADMIN_PANEL_PASSWORD` in `.env.local`.
2. Open `/admin`.
3. Login with the admin panel credentials. This is separate from the public `/login` and `/signup` flow.

## Create A Category

Go to `/admin/categories/new`, fill name, slug, descriptions, cover image, SEO fields, sort order and active status.

## Create A Prompt Pack

Go to `/admin/prompt-packs/new`, select category, add title, descriptions, price, tools, tags, SEO fields and publish.

## Add Prompts

Use `/admin/prompts/new` or CSV import on `/admin/prompts`.

Free prompts: set `is_free=true`, `is_premium=false`.
Premium prompts: set `is_free=false`, `is_premium=true`.

## Upload Before/After Images

1. Upload media in `/admin/media`.
2. Copy image URLs.
3. Create examples in `/admin/examples/new`.

## Publish Content

Use status `published` for packs, prompts and blog posts. Categories use `is_active`.

## SEO

Fill SEO title, description and keywords in category, prompt pack, blog and page forms. Check `/admin/seo`.

## Orders And Manual Access

Go to `/admin/orders` or `/admin/users`. Use grant access when payment needs manual correction.
