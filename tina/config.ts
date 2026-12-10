import { defineConfig } from "tinacms";

export default defineConfig({
  branch: "main",
  clientId: null,
  token: null,
  build: { outputFolder: "admin", publicFolder: "public" },
  media: { tina: { mediaRoot: "uploads", publicFolder: "public" } },
  schema: {
    collections: [
      {
        name: "home",
        label: "Home page",
        path: "src/data",
        format: "json",
        match: { include: "home" },
        ui: { allowedActions: { create: false, delete: false } },
        fields: [
          { type: "string", name: "heading", label: "Heading", required: true },
          { type: "string", name: "tagline", label: "Tagline" },
          { type: "string", name: "intro", label: "Introduction", ui: { component: "textarea" } },
          { type: "image", name: "photo", label: "Shopfront photo" },
          {
            type: "object",
            name: "services",
            label: "Services",
            list: true,
            ui: { itemProps: (item) => ({ label: item?.name }) },
            fields: [
              { type: "string", name: "name", label: "Service name" },
              { type: "string", name: "description", label: "Description", ui: { component: "textarea" } },
            ],
          },
          {
            type: "object",
            name: "hours",
            label: "Opening hours",
            list: true,
            ui: { itemProps: (item) => ({ label: item?.days }) },
            fields: [
              { type: "string", name: "days", label: "Days" },
              { type: "string", name: "times", label: "Times" },
            ],
          },
        ],
      },
    ],
  },
});
