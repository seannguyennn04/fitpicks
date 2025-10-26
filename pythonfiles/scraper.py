import requests
from bs4 import BeautifulSoup
from urllib.parse import urljoin
import time

BASE_URL = "https://www.depop.com"
SEARCH_URL = "https://www.depop.com/search/?q=mens+vintage+t+shirt"

headers = {
    "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 "
                  "(KHTML, like Gecko) Chrome/120.0 Safari/537.36"
}

def scrape_search(search_url, max_results=50):
    resp = requests.get(search_url, headers=headers, timeout=10)
    resp.raise_for_status()
    soup = BeautifulSoup(resp.text, "html.parser")

    results = []
    # Adjust selector based on actual page structure:
    for card in soup.select("a[href*='/products/']"):  # example: anchors that lead to product pages
        href = card.get("href")
        full_link = urljoin(BASE_URL, href)

        img = card.find("img")
        img_url = None
        if img:
            img_url = img.get("data-src") or img.get("src")
            if img_url:
                img_url = urljoin(BASE_URL, img_url)

        results.append({
            "listing_url": full_link,
            "image_url": img_url
        })

        if len(results) >= max_results:
            break

    return results

if __name__ == "__main__":
    items = scrape_search(SEARCH_URL, max_results=30)
    for it in items:
        print(it)
        time.sleep(0.5)  # polite delay
