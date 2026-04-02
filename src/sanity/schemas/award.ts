import { defineField, defineType } from "sanity"

export default defineType({
  name: "award",
  title: "Awards & Recognition",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Award Title",
      type: "string",
    }),
    defineField({
      name: "issuer",
      title: "Issuing Body",
      type: "string",
    }),
    defineField({
      name: "year",
      title: "Year Received",
      type: "string",
    }),
    defineField({
      name: "description",
      title: "Short Description",
      type: "text",
    }),
    defineField({
      name: "badge",
      title: "Badge Image",
      type: "image",
      options: { hotspot: true },
    }),
    defineField({
      name: "featured",
      title: "Featured Award?",
      type: "boolean",
    }),
  ],
})
