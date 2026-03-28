import requests
import json
import os

def test_api():
    url = "http://localhost:8000/api/generate"
    payload = {
      "industry": "Tech",
      "audience": "Developers",
      "values": "Innovation",
      "tone": "Modern",
      "keywords": "AI, Fast"
    }
    
    print(f"Calling {url}...")
    try:
        r = requests.post(url, json=payload)
        if r.status_code == 200:
            data = r.json()
            logo_url = data.get("logoUrl")
            print(f"✅ Success! Logo URL: {logo_url}")
            
            if logo_url and "localhost" in logo_url:
                print(f"   Downloading logo from {logo_url}...")
                img_r = requests.get(logo_url)
                if img_r.status_code == 200:
                     print(f"   ✅ Image downloaded successfully ({len(img_r.content)} bytes)")
                else:
                     print(f"   ❌ Image download failed: {img_r.status_code}")
            elif logo_url:
                print(f"   (External URL detected: {logo_url})")
            else:
                print("   ❌ No Logo URL returned!")
        else:
            print(f"❌ API Error: {r.status_code} - {r.text}")
    except Exception as e:
        print(f"❌ Connection Failed: {e}")

if __name__ == "__main__":
    test_api()
