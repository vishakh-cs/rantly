export const Approaches = {
    RetrieveThenRead: "rtr",
    ReadRetrieveRead: "rrr",
    ReadDecomposeAsk: "rda"
};

export const createAskRequestOverrides = ({
    semanticRanker,
    semanticCaptions,
    excludeCategory,
    top,
    temperature,
    promptTemplate,
    promptTemplatePrefix,
    promptTemplateSuffix,
    suggestFollowupQuestions,
} = {}) => ({
    semanticRanker,
    semanticCaptions,
    excludeCategory,
    top,
    temperature,
    promptTemplate,
    promptTemplatePrefix,
    promptTemplateSuffix,
    suggestFollowupQuestions
});

export const createAskRequest = ({
    question,
    approach,
    overrides
}) => ({
    question,
    approach,
    overrides: overrides ? createAskRequestOverrides(overrides) : undefined,
});

export const createAskResponse = ({
    answer,
    thoughts = null,
    data_points = [],
    error,
}) => ({
    answer,
    thoughts,
    data_points,
    error
});

export const createChatTurn = (user, bot) => ({
    user,
    bot
});

// Updated createChatRequest function
export const createChatRequest = ({
    history,
    approach,
    overrides,
    chatId // Accept chatId as a parameter
}) => ({
    history,
    approach,
    overrides: overrides ? createAskRequestOverrides(overrides) : undefined,
    chatId // Include chatId in the returned object
});

export const createUploadFileRequest = (formData) => ({
    formData
});

export const createUploadFileResponse = ({
    success,
    message,
    error
}) => ({
    success,
    message,
    error
});


