import fs from "node:fs";

async function generateDayProblem() {
  const [day, fileName] = process.argv.slice(2);
  const directoryName = `Day_${day}`;

  try {
    fs.rmSync(directoryName, { force: true, recursive: true });
    fs.mkdirSync(directoryName);
  } catch (_error: any) {
    const error = _error satisfies { code: string };

    if (error.code !== "EEXIST") {
      throw _error;
    }
  }

  // Folder was created or already exists

  try {
    fs.writeFileSync(
      `${directoryName}/data.ts`,
      `export const day_${day}_example = '';\n\nexport const day_${day}_data = '';`,
    );

    fs.writeFileSync(
      `${directoryName}/test.ts`,
      `import { ${fileName} } from './${fileName}.ts';\n\n`,
    );

    fs.writeFileSync(
      `${directoryName}/${fileName}.ts`,
      `export class ${fileName} {\n}`,
    );
  } catch (error) {}
}

generateDayProblem();
