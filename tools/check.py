"""Check every digest file and rebuild data/index.json. Run from the repository root."""
import glob,json,os,re,sys
FIELDS={"wine","violet","petrol","indigo","rust","blue"}
ARTS=set(re.findall(r"^([a-z]+)\(k,t\)",open("index.html").read(),re.M))-{"cover"}
bad=[];days=[]
for f in sorted(glob.glob("data/20*.json")):
    d=json.load(open(f));n=os.path.basename(f)[:-5];days.append(n);seen=set()
    if d["date"]!=n: bad.append(f"{n}: date does not match file name")
    if not d["papers"]: bad.append(f"{n}: no papers")
    for p in d["papers"]:
        i=p["id"];w=lambda m:bad.append(f"{n} {i}: {m}")
        if not re.fullmatch(r"\d{4}\.\d{4,5}",i): w("bad id")
        if i in seen: w("duplicate")
        seen.add(i)
        if p["field"] not in FIELDS: w("unknown field "+p["field"])
        if p["art"] not in ARTS: w("unknown art "+p["art"])
        for k in("title","cap"):
            if not p.get(k): w("missing "+k)
        if len(p["sum"])!=1 or len(p["sum"][0])>420: w("summary must be one paragraph of at most 420 characters")
        for k,hi in(("did",4),("found",5),("cav",4)):
            if not 1<=len(p[k])<=hi: w(f"{k}: needs 1 to {hi} points")
            if any(len(x)>125 for x in p[k]): w(f"{k}: point over 125 characters")
        if p.get("deep") and not os.path.exists(p["deep"]): w("deep dive file missing")
json.dump(days,open("data/index.json","w"))
print("\n".join(bad) or f"OK: {len(days)} day(s)");sys.exit(bool(bad))
