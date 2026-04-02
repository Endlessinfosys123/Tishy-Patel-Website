import { defineField, defineType } from "sanity"

export default defineType({
  name: "futurePlan",
  title: "Future Plans",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Milestone Title",
      type: "string",
    }),
    defineField({
      name: "description",
      title: "Description",
      type: "text",
    }),
    defineField({
      name: "year",
      title: "Target Year",
      type: "string",
    }),
    defineField({
      name: "icon",
      title: "Icon Name (Lucide)",
      type: "string",
    }),
    defineField({
      name: "status",
      title: "Status",
      type: "string",
      options: {
        list: ["Upcoming", "Planned", "In-Progress", "Completed"],
      },
    }),
  ],
})
