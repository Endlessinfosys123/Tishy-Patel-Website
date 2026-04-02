import { defineField, defineType } from "sanity"

export default defineType({
  name: "contactInfo",
  title: "Contact Information",
  type: "document",
  fields: [
    defineField({
      name: "email",
      title: "Email Address",
      type: "string",
    }),
    defineField({
      name: "phone1",
      title: "Primary Phone",
      type: "string",
    }),
    defineField({
      name: "phone2",
      title: "Secondary Phone",
      type: "string",
    }),
    defineField({
      name: "address",
      title: "Office Address",
      type: "text",
    }),
    defineField({
      name: "socials",
      title: "Social Links",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            { name: "platform", type: "string", title: "Platform (Instagram, LinkedIn, etc.)" },
            { name: "url", type: "url", title: "URL" },
            { name: "username", type: "string", title: "Username (@handle)" },
          ],
        },
      ],
    }),
  ],
})
