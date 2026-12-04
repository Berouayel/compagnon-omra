"""Intersect CAP areas with the same simplified road traces displayed in the guide."""
import json
import math
import re
from pathlib import Path

def traces():
    text=(Path(__file__).resolve().parents[1]/"road-traces.js").read_text("utf-8")
    rows=re.findall(r"^  (\w+):\s*\{[^{}]*?points:\s*(\[.*?^    \])", text, re.M|re.S)
    roads={name:json.loads(points) for name,points in rows}
    if set(roads)!={"medinaMakkah","medinaBadrMakkah","makkahJeddah"}:
        raise ValueError("route traces unavailable")
    return roads

def cross(a,b,p):
    return (b[0]-a[0])*(p[1]-a[1])-(b[1]-a[1])*(p[0]-a[0])

def intersects(a,b,c,d):
    for i in (0,1):
        if max(a[i],b[i])<min(c[i],d[i]) or max(c[i],d[i])<min(a[i],b[i]):return False
    return cross(a,b,c)*cross(a,b,d)<=0 and cross(c,d,a)*cross(c,d,b)<=0

def contains(p,ring):
    hit=False
    for a,b in zip(ring,ring[1:]+ring[:1]):
        if (a[0]>p[0])!=(b[0]>p[0]) and p[1]<(b[1]-a[1])*(p[0]-a[0])/(b[0]-a[0])+a[1]:
            hit=not hit
    return hit

def crosses_area(line,area):
    for poly in area.findall("polygon"):
        ring=[tuple(map(float,p.split(","))) for p in (poly.text or "").split()]
        if len(ring)<3:continue
        if contains(line[0],ring):return True
        edges=list(zip(ring,ring[1:]+ring[:1]))
        if any(intersects(a,b,c,d) for a,b in zip(line,line[1:]) for c,d in edges):return True
    for circle in area.findall("circle"):
        centre,radius=circle.text.split()
        y,x=map(float,centre.split(","))
        scale=111.195*math.cos(math.radians(y))
        pts=[((lon-x)*scale,(lat-y)*111.195) for lat,lon in line]
        for (ax,ay),(bx,by) in zip(pts,pts[1:]):
            dx,dy=bx-ax,by-ay
            t=max(0,min(1,-(ax*dx+ay*dy)/(dx*dx+dy*dy))) if dx or dy else 0
            if math.hypot(ax+t*dx,ay+t*dy)<=float(radius):return True
    return False
