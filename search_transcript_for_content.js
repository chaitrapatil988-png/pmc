const fs = require('fs');
const readline = require('readline');

const logFile = 'C:\\Users\\patil\\.gemini\\antigravity\\brain\\d72a98b4-f577-4f8a-aa01-f4ad4f2a9f5a\\.system_generated\\logs\\transcript_full.jsonl';

async function search() {
  const fileStream = fs.createReadStream(logFile);
  const rl = readline.createInterface({
    input: fileStream,
    crlfDelay: Infinity
  });

  let fileContents = {};

  for await (const line of rl) {
    if (!line.trim()) continue;
    try {
      const step = JSON.parse(line);
      
      // Check tool calls
      if (step.tool_calls) {
        step.tool_calls.forEach(tc => {
          if (tc.name === 'write_to_file' || tc.name === 'replace_file_content') {
            const args = tc.args || {};
            // If it has code content or replacement content
            const content = args.CodeContent || args.ReplacementContent;
            const target = args.TargetFile || args.AbsolutePath;
            if (target && content) {
              const name = target.split('/').pop().split('\\').pop();
              if (content.length > 5000) { // likely full file or large block
                if (!fileContents[name]) fileContents[name] = [];
                fileContents[name].push({
                  step: step.step_index,
                  type: tc.name,
                  content: content
                });
              }
            }
          }
        });
      }

      // Check responses/outputs
      if (step.source === 'SYSTEM' && step.content) {
        // Find if this is a view_file output showing full content
        if (step.content.includes('File Path:')) {
          const match = step.content.match(/File Path: `file:\/\/\/(.*?)`/);
          if (match) {
            const filePath = match[1];
            const name = filePath.split('/').pop();
            // Extract the lines
            // Let's store the full system content
            if (!fileContents[name]) fileContents[name] = [];
            fileContents[name].push({
              step: step.step_index,
              type: 'view_file_output',
              content: step.content
            });
          }
        }
      }
    } catch (e) {}
  }

  Object.keys(fileContents).forEach(name => {
    console.log(`${name} has ${fileContents[name].length} versions in log.`);
  });
}

search();
