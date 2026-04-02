import { defineField, defineType } from "sanity"

export default defineType({
  name: "achievement",
  title: "Achievements",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Achievement Title",
      type: "string",
    }),
    defineField({
      name: "date",
      title: "Completion Date",
      type: "date",
    }),
    defineField({
      name: "description",
      title: "Short Description",
      type: "text",
    }),
    defineField({
      name: "category",
      title: "Category",
      type: "string",
      options: {
        list: ["Business", "Technology", "Community", "Education"],
      },
    }),
    defineField({
      name: "icon",
      title: "Icon Name (Lucide)",
      type: "string",
    }),
  ],
})
