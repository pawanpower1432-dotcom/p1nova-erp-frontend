import { Amplify } from "aws-amplify";
import { getLivenessCredentials } from "../services/faceService";

let configured = false;

export const configureLiveness = () => {
  if (configured) {
    return;
  }

  Amplify.configure(
    {},
    {
      Auth: {
        credentialsProvider: {
          getCredentialsAndIdentityId: async () => {
            const data = await getLivenessCredentials();

            return {
              credentials: {
                accessKeyId: data.accessKeyId,
                secretAccessKey: data.secretAccessKey,
                sessionToken: data.sessionToken,
                expiration: data.expiration
                  ? new Date(data.expiration)
                  : undefined,
              },
            };
          },

          clearCredentialsAndIdentityId: () => {
            // Credentials are temporary.
            // Backend will provide fresh credentials
            // whenever Amplify requests them.
          },
        },
      },
    }
  );

  configured = true;
};