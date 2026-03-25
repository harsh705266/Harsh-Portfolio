import urllib.request, re

req = urllib.request.Request('https://en.wikipedia.org/wiki/Lovely_Professional_University', headers={'User-Agent': 'Mozilla/5.0'})
html = urllib.request.urlopen(req).read().decode('utf-8')
m = re.search(r'src=\"(//upload\.wikimedia\.org/wikipedia/en/thumb/[^\"]+\.png/\d+px-[^\"]+\.png)\"', html)
url = 'https:' + m.group(1) if m else None
print('Found URL:', url)
if url:
    urllib.request.urlretrieve(url, './src/assets/images/lpuLogo.png')
