const converstions = new Map<string, string>();

// Export Puplic interfaces

export const conversationRepository = {
   getLastResponseId(conversationId: string) {
      return converstions.get(conversationId);
   },

   setLastResponseId(conversationId: string, responseId: string) {
      converstions.set(conversationId, responseId);
   },
};
