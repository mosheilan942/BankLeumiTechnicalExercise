import { createTemplateAction } from '@backstage/plugin-scaffolder-node';
import fs from 'fs';
const path = require("path");


/**
 * Creates an `acme:example` Scaffolder action.
 *
 * @remarks
 *
 * See {@link https://example.com} for more information.
 *
 * @public
 */
export function createExampleAction() {
  // For more information on how to define custom actions, see
  //   https://backstage.io/docs/features/software-templates/writing-custom-actions
  return createTemplateAction({
    id: 'js:run',
    description: 'Runs a JavaScript snippet as part of the scaffolding process',
    schema: {
      input: {
        title: z =>
          z.string({
            description:
              "title to be included in the generated README.md file",
          }),
      },
    },
    async handler(ctx) {
      ctx.logger.info(
        `Running example template with parameters: ${ctx.input.title}`,
      );

      let arg = ctx.input.title.split("=").slice(-1)[0];

      if (!arg) {
        arg = "This is a default name";
      }

      const content = `# ${arg}

      This README was generated automatically.`;

      
      const filePath = path.join(ctx.workspacePath, 'README.md');
      fs.mkdirSync(path.dirname(filePath), { recursive: true });
      fs.writeFileSync(filePath, content);

      console.log('README.md created!');

      await new Promise(resolve => setTimeout(resolve, 1000));
    },
  });
}
