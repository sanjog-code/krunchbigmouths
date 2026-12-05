import json
import os

transcript_path = r'C:\Users\sanjo\.gemini\antigravity\brain\b73359d7-7922-41ff-8452-9b9d5c1aa5d9\.system_generated\logs\transcript_full.jsonl'
burgershop_dir = r'c:\Users\sanjo\Downloads\portfolio\burgershop'

os.makedirs(burgershop_dir, exist_ok=True)
os.makedirs(os.path.join(burgershop_dir, 'assets', 'models'), exist_ok=True)

files = {}

with open(transcript_path, 'r', encoding='utf-8') as f:
    for line in f:
        data = json.loads(line)
        idx = data.get('step_index')
        calls = data.get('tool_calls', [])
        for call in calls:
            name = call.get('name')
            args = call.get('args', {})
            path = args.get('Path', '')
            if 'burgershop' in path:
                filename = os.path.basename(path)
                if name == 'write_file':
                    content = args.get('Content', '')
                    files[filename] = content
                    print(f"Step {idx}: write_file {filename} ({len(content)} chars)")
                elif name == 'edit_file':
                    target = args.get('Target', '')
                    replacement = args.get('Replacement', '')
                    if filename in files:
                        if target in files[filename]:
                            files[filename] = files[filename].replace(target, replacement)
                            print(f"Step {idx}: edit_file {filename} (SUCCESS)")
                        else:
                            print(f"Step {idx}: edit_file {filename} (TARGET NOT FOUND)")
                    else:
                        print(f"Step {idx}: edit_file {filename} (FILE NOT INITIALIZED)")

for filename, content in files.items():
    out_path = os.path.join(burgershop_dir, filename)
    with open(out_path, 'w', encoding='utf-8') as f:
        f.write(content)
    print(f"WROTE {out_path} ({len(content)} chars)")

print("Reconstruction complete.")
