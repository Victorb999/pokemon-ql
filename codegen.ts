import { CodegenConfig } from '@graphql-codegen/cli';

const config: CodegenConfig = {
    overwrite: true,
    schema: "https://graphql.pokeapi.co/v1beta2",
    documents: "src/services/**/*.ts",
    generates: {
        "src/gql/": {
            preset: "client"
        }
    },
    ignoreNoDocuments: true
};

export default config;
