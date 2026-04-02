import { defineField, defineType } from "sanity"

export default defineType({
  name: "visionMission",
  title: "Vision & Mission",
  type: "document",
  fields: [
    defineField({
      name: "visionTitle",
      title: "Vision Title",
      type: "string",
    }),
    defineField({
      name: "visionContent",
      title: "Vision Content",
      type: "text",
    }),
    defineField({
      name: "visionIcon",
      title: "Vision Icon Name (Lucide)",
      type: "string",
    }),
    defineField({
      name: "missionTitle",
      title: "Mission Title",
      type: "string",
    }),
    defineField({
      name: "missionContent",
      title: "Mission Content",
      type: "text",
    }),
    defineField({
      name: "missionIcon",
      title: "Mission Icon Name (Lucide)",
      type: "string",
    }),
  ],
})
