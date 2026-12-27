"""Build the Claude version of the app and its database files into dist/. Run from the repository root.
   python3 tools/build.py [date]   date: also write that day's documents and paper texts (needs pdftotext)"""
import base64,glob,json,os,re,subprocess,sys,time
b=lambda p:base64.b64encode(open(p,"rb").read()).decode()
s=open("index.html").read()
s=re.sub(r"url\((fonts/[^)]+)\)",lambda m:"url(data:font/woff2;base64,"+b(m[1])+")",s)
s=re.sub(r'<link rel="(?:manifest|icon|apple-touch-icon)"[^>]*>',"",s)
s=s.replace('<link rel="stylesheet" href="deep/player.css">',"<style>"+open("deep/player.css").read()+"</style>")
figs={os.path.basename(p)[:-5]:"data:image/webp;base64,"+b(p) for p in glob.glob("deep/fig/*.webp")}
js=open("deep/player.js").read()+"\nwindow.FIGS="+json.dumps(figs)+";\n"+"".join(open(p).read() for p in glob.glob("deep/2*.js"))
s=s.replace('<script src="deep/player.js"></script>',"<script>"+js+"</script>")
assert 'src="deep' not in s and 'href="deep' not in s
os.makedirs("dist/texts",exist_ok=True)
open("dist/index.html","w").write(s)
json.dump({"days":json.load(open("data/index.json"))},open("dist/meta.json","w"))
if len(sys.argv)>1:
    day=json.load(open(f"data/{sys.argv[1]}.json"));json.dump(day,open("dist/day.json","w"),ensure_ascii=False)
    for p in day["papers"]:
        i=p["id"];pdf=f"dist/texts/{i}.pdf"
        if not os.path.exists(pdf):
            subprocess.run(["curl","-sS","-m","90","-o",pdf,"https://arxiv.org/pdf/"+i],check=True);time.sleep(1.5)
        t=subprocess.run(["pdftotext",pdf,"-"],capture_output=True,text=True,errors="replace").stdout
        t=re.sub(r"-\n(?=[a-z])","",t)
        refs=[m.start() for m in re.finditer(r"\n\s*(?:REFERENCES|References)\s*\n",t)]
        if refs and refs[-1]>len(t)*.3:
            app=re.search(r"\n\s*(?:APPENDIX|Appendix A)",t[refs[-1]:]);t=t[:refs[-1]]+(t[refs[-1]+app.start():] if app else "")
        t=re.sub(r"[ \t]+"," ",re.sub(r"\n{2,}","\n",t)).strip()
        while len(json.dumps({"text":t},ensure_ascii=False).encode())>200000: t=t[:int(len(t)*.95)]
        if len(t)<3000: print("WARNING: little text for",i)
        json.dump({"text":t},open(f"dist/texts/{i}.json","w"),ensure_ascii=False)
        print(i,len(t))
print("built",len(s)//1024,"KB")
