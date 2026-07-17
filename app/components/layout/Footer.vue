<script setup lang="ts">
import FootersMegaFooterAdapter from "~/components/storefront-studio/footers/mega-footer/shopware-adapter.vue";
const footerFields = {
  "brand": "Studio Berlin",
  "brandLine": "Exclusive Studio",
  "email": "info@demoshop.com",
  "address": "Alexanderplatz 123, 10178 Berlin",
  "cols": [
    {
      "label": "Shop",
      "items": [
        "Home",
        "Collections",
        "Workshops"
      ]
    },
    {
      "label": "Info",
      "items": [
        "About Us",
        "Contact",
        "Legal & Company"
      ]
    }
  ],
  "subHeading": "Stay Connected",
  "subBody": "Follow us for the latest updates and exclusive drops.",
  "subPlaceholder": "Your email address",
  "subFine": "We respect your privacy.",
  "bigWord": "Studio",
  "copyright": "© 2024 Studio Berlin",
  "legal": "All rights reserved."
} satisfies Record<string, unknown>;
</script>

<template>
    <div data-storefront-builder-component="true" data-route-id="footer" data-component-index="0" data-component-type="footers/mega-footer" data-kind="chrome-footer">
      <FootersMegaFooterAdapter v-bind="footerFields" />
    </div>
</template>
