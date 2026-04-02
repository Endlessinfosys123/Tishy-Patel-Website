import { defineField, defineType } from "sanity"

export default defineType({
  name: "goal",
  title: "Goals",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Goal Title",
      type: "string",
    }),
    defineField({
      name: "description",
      title: "Description",
      type: "text",
    }),
    defineField({
      name: "targetYear",
      title: "Target Year",
      type: "string",
    }),
    defineField({
      name: "type",
      title: "Goal Type",
      type: "string",
      options: {
        list: ["Short-term", "Mid-term", "Long-term"],
      },
    }),
    defineField({
      name: "icon",
      title: "Icon Name (Lucide)",
      type: "string",
    }),
  ],
})
