from langchain_core.messages import AIMessage
msg = AIMessage(content=[{"type": "text", "text": "Hello world"}])
output = msg.content
if isinstance(output, list) and len(output) > 0 and isinstance(output[0], dict) and "text" in output[0]:
    print("Extracting from list:", output[0].get("text"))
elif isinstance(output, str):
    print("It is a string:", output)
else:
    print("Something else:", output)
