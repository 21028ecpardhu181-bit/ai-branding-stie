import requests
import os
import time

def test_logo_gen():
    print("1. Checking Static Directory...")
    static_dir = os.path.join(os.path.dirname(__file__), "static", "generated_logos")
    if not os.path.exists(static_dir):
        print(f"FAILED: Directory {static_dir} does not exist.")
        return
    
    files = os.listdir(static_dir)
    print(f"   Found {len(files)} files in {static_dir}")
    if files:
        last_file = files[-1]
        print(f"   Last file: {last_file}")
        
    print("\n2. Testing Static File Serving...")
    if files:
        test_url = f"http://localhost:8000/static/generated_logos/{last_file}"
        try:
            r = requests.get(test_url)
            if r.status_code == 200:
                print(f"   SUCCESS: Downloaded {test_url} ({len(r.content)} bytes)")
            else:
                print(f"   FAILED: {test_url} returned {r.status_code}")
        except Exception as e:
            print(f"   FAILED: Connection error to {test_url}: {e}")
    else:
        print("   Skipping (no files to test)")

    print("\n3. Testing Generation Endpoint...")
    url = "http://localhost:8000/api/generate" # Wait, endpoint is generate/visuals usually?
    # server/main.py has /api/generate/visuals
    
    # But GeneratorPage calls /api/generate usually?
    # Let's check main.py endpoints.
    # Step 1530:
    # @app.post("/api/generate/visuals")
    # @app.post("/api/generate") -> No, I see /api/generate/creative etc.
    # But wait, implementation_plan.md says /api/generate calls wrapper.
    # I should check if /api/generate exists in main.py.
    
    pass

if __name__ == "__main__":
    test_logo_gen()
