const fs = require('fs');
const readline = require('readline');
const path = require('path');

const logFile = 'C:\\Users\\patil\\.gemini\\antigravity\\brain\\d72a98b4-f577-4f8a-aa01-f4ad4f2a9f5a\\.system_generated\\logs\\transcript_full.jsonl';

async function processLineByLine() {
  const fileStream = fs.createReadStream(logFile);
  const rl = readline.createInterface({
    input: fileStream,
    crlfDelay: Infinity
  });

  let fileHistory = {};

  for await (const line of rl) {
    if (!line.trim()) continue;
    try {
      const step = JSON.parse(line);
      
      // Look at tool calls in the step
      if (step.tool_calls) {
        step.tool_calls.forEach(tc => {
          if (tc.name === 'write_to_file' || tc.name === 'replace_file_content' || tc.name === 'multi_replace_file_content') {
            const args = tc.args || {};
            const target = args.TargetFile || args.AbsolutePath;
            if (target && target.endsWith('.html')) {
              const basename = path.basename(target);
              if (!fileHistory[basename]) fileHistory[basename] = [];
              fileHistory[basename].push({
                type: tc.name,
                args: args,
                step: step.step_index
              });
            }
          }
        });
      }

      // Also check if this was a system generated output (tool response)
      if (step.source === 'SYSTEM' && step.content) {
        // Maybe it's a view_file output
        // We can parse the text to see if it starts with "File Path: " or "Total Lines: "
        if (step.content.includes('File Path:')) {
          const match = step.content.match(/File Path: `file:\/\/\/(.*?)`/);
          if (match) {
            const filePath = match[1];
            if (filePath.endsWith('.html')) {
              const basename = path.basename(filePath);
              if (!fileHistory[basename]) fileHistory[basename] = [];
              fileHistory[basename].push({
                type: 'view_file_output',
                content: step.content,
                step: step.step_index
              });
            }
          }
        }
      }

    } catch (e) {
      // Ignore JSON parse errors
    }
  }

  // Print history of each HTML file
  Object.keys(fileHistory).forEach(file => {
    console.log(`--- History for ${file} ---`);
    fileHistory[file].forEach(h => {
      console.log(`  Step ${h.step}: ${h.type}`);
    });
  });
}

processLineByLine();
