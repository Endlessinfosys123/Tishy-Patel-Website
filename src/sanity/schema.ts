import { type SchemaTypeDefinition } from "sanity"
import personalInfo from "./schemas/personalInfo"
import visionMission from "./schemas/visionMission"
import goal from "./schemas/goal"
import achievement from "./schemas/achievement"
import award from "./schemas/award"
import blogPost from "./schemas/blogPost"
import futurePlan from "./schemas/futurePlan"
import contactInfo from "./schemas/contactInfo"

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [
    personalInfo,
    visionMission,
    goal,
    achievement,
    award,
    blogPost,
    futurePlan,
    contactInfo,
  ],
}
