// One description per type. The create and edit forms are drawn from this.
//   apiPath:  where the backend lives (used with apiFetch)
//   listPath: where the page lives in the app (used with navigate and Cancel)
//   fields:   one entry per input. name must be exactly the key the backend expects.
//             required: true means the backend rejects the request without it.

// ===== SHARED FIELDS =====
const visibilityField = {
    name: "visibility",
    label: "VISIBILITY",
    type: "select",
    options: ["PRIVATE", "PUBLIC"],
};

const relationOptions = [
    // Immediate family
    "MOTHER", "FATHER", "SON", "DAUGHTER", "BROTHER", "SISTER", "HUSBAND", "WIFE",
    // Extended family
    "GRANDFATHER", "GRANDMOTHER", "GRANDSON", "GRANDDAUGHTER",
    "GREAT_GRANDFATHER", "GREAT_GRANDMOTHER", "GREAT_GRANDSON", "GREAT_GRANDDAUGHTER",
    "UNCLE", "AUNT", "COUSIN", "NEPHEW", "NIECE",
    // In-laws and blended family
    "MOTHER_IN_LAW", "FATHER_IN_LAW", "BROTHER_IN_LAW", "SISTER_IN_LAW", "SON_IN_LAW", "DAUGHTER_IN_LAW",
    "STEPMOTHER", "STEPFATHER", "STEPSON", "STEPDAUGHTER", "STEPBROTHER", "STEPSISTER",
    "HALF_BROTHER", "HALF_SISTER",
    // Social and peer
    "FRIEND", "BEST_FRIEND", "ACQUAINTANCE", "NEIGHBOR", "ROOMMATE", "CLASSMATE", "TEAMMATE",
    // Professional
    "COLLEAGUE", "BOSS", "EMPLOYEE", "MENTOR", "MENTEE", "TEACHER", "STUDENT", "ADVISOR", "CLIENT",
    // Romantic and legal
    "PARTNER", "FIANCE", "FIANCEE", "EX_PARTNER", "EX_SPOUSE", "GUARDIAN", "WARD",
    "GODFATHER", "GODMOTHER", "GODCHILD",
    "ADOPTIVE_PARENT", "ADOPTIVE_CHILD", "FOSTER_PARENT", "FOSTER_CHILD",
];

// ===== CONFIGS =====
const formConfigs = {
    chapter: {
        apiPath: "/chapters",
        listPath: "/chapters",
        hasImage: true,
        fields: [
            { name: "title", label: "TITLE", type: "text", required: true },
            { name: "subtitle", label: "SUBTITLE", type: "text", required: true },
            { name: "startDate", label: "START DATE", type: "date" },
            { name: "endDate", label: "END DATE", type: "date" },
            { name: "content", label: "DESCRIPTION", type: "textarea" },
            visibilityField,
        ],
    },

    story: {
        apiPath: "/stories",
        listPath: "/stories",
        hasImage: true,
        fields: [
            { name: "title", label: "TITLE", type: "text", required: true },
            { name: "subtitle", label: "SUBTITLE", type: "text", required: true },
            { name: "startDate", label: "START DATE", type: "date" },
            { name: "endDate", label: "END DATE", type: "date" },
            { name: "content", label: "DESCRIPTION", type: "textarea" },
            visibilityField,
        ],
    },

    memory: {
        apiPath: "/memories",
        listPath: "/memories",
        hasImage: true,
        fields: [
            { name: "title", label: "TITLE", type: "text", required: true },
            { name: "subtitle", label: "SUBTITLE", type: "text", required: true },
            { name: "date", label: "DATE", type: "date" },
            { name: "content", label: "DESCRIPTION", type: "textarea" },
            visibilityField,
        ],
    },

    artifact: {
        apiPath: "/artifacts",
        listPath: "/artifacts",
        hasImage: true,
        fields: [
            { name: "title", label: "TITLE", type: "text", required: true },
            { name: "subtitle", label: "SUBTITLE", type: "text", required: true },
            // SPECIAL: the backend wants an object, { name: "Clothing" }, not a plain string.
            // The form value is text, so it has to be wrapped before it is sent.
            { name: "artifactType", label: "CATEGORY", type: "text" },
            { name: "content", label: "DESCRIPTION", type: "textarea" },
            visibilityField,
        ],
        // Runs just before sending: turns the text "Music" into { name: "Music" }
        toPayload: (values) => ({
            ...values,
            artifactType: values.artifactType?.trim()
                ? { name: values.artifactType.trim() }
                : null,
        }),

        // The opposite of toPayload: turns { id, name } from the API into the text the form shows
        fromItem: (item) => ({
            artifactType: item.artifactType?.name ?? "",
        }),
    },

    person: {
        apiPath: "/persons",    // the API says "persons" ...
        listPath: "/people", // ... but the page in the app is "/people"
        hasImage: true,
        fields: [
            { name: "name", label: "NAME", type: "text", required: true },
            { name: "subtitle", label: "SUBTITLE", type: "text" },
            { name: "relation", label: "RELATION", type: "select", options: relationOptions },
            { name: "content", label: "DESCRIPTION", type: "textarea" },
            visibilityField,
        ],
    },

    place: {
        apiPath: "/places",
        listPath: "/places",
        hasImage: true,
        fields: [
            { name: "name", label: "NAME", type: "text", required: true },
            { name: "subtitle", label: "SUBTITLE", type: "text" },
            { name: "address", label: "ADDRESS", type: "text" },
            { name: "city", label: "CITY", type: "text" },
            { name: "country", label: "COUNTRY", type: "text" },
            { name: "latitude", label: "LATITUDE", type: "number" },
            { name: "longitude", label: "LONGITUDE", type: "number" },
            { name: "content", label: "DESCRIPTION", type: "textarea" },
            visibilityField,
        ],
    },

    user: {
        apiPath: "/users",
        listPath: "/your-page",          // where Cancel and "saved" go back to. Use your real route
        loadPath: "/users/current",      // GET /users/{id} is admin only, so load yourself from here
        singular: "profile",
        hasImage: true,
        hasMentions: false,
        canDelete: false,
        fields: [
            { name: "name", label: "NAME", type: "text", required: true },
            { name: "email", label: "EMAIL", type: "email", required: true },
            { name: "birthDate", label: "BIRTHDAY", type: "date" },
            { name: "bornAt", label: "BORN IN", type: "text" },
            { name: "residence", label: "LIVES IN", type: "text" },
            { name: "education", label: "EDUCATION", type: "text" },
            { name: "occupation", label: "OCCUPATION", type: "text" },
            { name: "bio", label: "ABOUT ME", type: "textarea" },
        ],
    },
    entityList: {
        apiPath: "/entity-lists",
        listPath: "/lists",
        hasImage: true,
        fields: [
            { name: "title", label: "TITLE", type: "text", required: true },
            { name: "subtitle", label: "SUBTITLE", type: "text", required: true },
            { name: "items", label: "ITEMS (one per line)", type: "list" },
            visibilityField,
        ],

        toPayload: (values) => ({
            title: values.title,
            subtitle: values.subtitle,
            visibility: values.visibility,
            items: (values.items ?? []).map((item) => item.trim()).filter(Boolean),
        }),

        fromItem: (item) => ({
            ...item,
            items: item.items.map((entry) => entry.text),
        }),
    },
};

// ===== EXPORTS =====
export default formConfigs;
