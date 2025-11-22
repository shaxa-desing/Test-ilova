import json
import requests

BOT_TOKEN = "8560429133:AAHtssx1XiGfpmqMeKxOLcrQoO-rvoTQkAk"
CHAT_ID = "5833828220"

with open("user_answers.json", "r", encoding="utf-8") as f:
    data = json.load(f)

message = f"Foydalanuvchi: {data['name']}\nSinf: {data['class']}\nJavoblar:\n"
for ans in data['answers']:
    message += f"- {ans['question']} : {ans['answer']}\n"

url = f"https://api.telegram.org/bot{BOT_TOKEN}/sendMessage"
payload = {"chat_id": CHAT_ID, "text": message}
r = requests.post(url, data=payload)

print(r.status_code)
print(r.text)