import json
import os
import glob

base_dir = r'C:\Users\patil\.gemini\antigravity-ide\brain'
files_to_recover = ['index.html', 'about.html', 'features.html', 'pricing.html', 'events.html']
contents = {f: None for f in files_to_recover}
timestamps = {f: 0 for f in files_to_recover}

# find all transcript_full.jsonl files
log_files = glob.glob(os.path.join(base_dir, '*', '.system_generated', 'logs', 'transcript_full.jsonl'))

for log_file in log_files:
    try:
        with open(log_file, 'r', encoding='utf-8') as f:
            for line in f:
                if not line.strip(): continue
                try:
                    step = json.loads(line)
                    # Use step index as a proxy for timestamp if we don't have real time
                    step_time = step.get('step_index', 0)
                    
                    if 'tool_calls' in step:
                        for tc in step['tool_calls']:
                            if tc.get('name') in ['write_to_file', 'replace_file_content', 'multi_replace_file_content']:
                                args = tc.get('args', {})
                                target = args.get('TargetFile', '')
                                for html_file in files_to_recover:
                                    if target.endswith(html_file):
                                        if tc.get('name') == 'write_to_file':
                                            if 'CodeContent' in args:
                                                # Take the longest one or latest one? We'll just take latest
                                                # But wait, step index is only relative to the conversation
                                                # Let's just store all full contents by their length
                                                c = args['CodeContent']
                                                if contents[html_file] is None or len(c) > len(contents[html_file]):
                                                    contents[html_file] = c
                    
                    if step.get('source') == 'SYSTEM' and step.get('content') and 'File Path: ' in step.get('content', ''):
                        content_text = step['content']
                        for html_file in files_to_recover:
                            if f"{html_file}" in content_text:
                                lines = content_text.split('\n')
                                in_file = False
                                file_lines = []
                                for l in lines:
                                    if 'The following code has been modified to include a line number' in l:
                                        in_file = True
                                        continue
                                    if 'The above content shows the entire, complete file contents' in l or 'The above content does NOT show the entire file contents' in l:
                                        in_file = False
                                        break
                                    if in_file:
                                        parts = l.split(': ', 1)
                                        if len(parts) == 2 and parts[0].isdigit():
                                            file_lines.append(parts[1])
                                if file_lines:
                                    c = '\n'.join(file_lines)
                                    if contents[html_file] is None or len(c) > len(contents[html_file]):
                                        contents[html_file] = c

                except Exception:
                    pass
    except Exception:
        pass

os.makedirs('recovered', exist_ok=True)
for f, c in contents.items():
    if c:
        with open(os.path.join('recovered', f), 'w', encoding='utf-8') as out:
            out.write(c)
        print(f"Recovered {f} (size: {len(c)})")
    else:
        print(f"Could not recover {f}")
