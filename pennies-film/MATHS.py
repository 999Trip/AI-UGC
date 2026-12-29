# every sum in script.txt
G = 2.5; LB = 453.59237                      # grams in a penny (US Mint), grams in a pound
price = 400_000; n = price * 100
lb = n * G / LB
print(f'pennies for ${price:,}: {n:,}                      script: forty million')
print(f'weight: {n*G/1e6:.0f} metric tons = {lb:,.0f} lb = {lb/2000:.1f} US tons   script: a hundred and ten tons')
print(f'trucks: {lb/80_000:.2f} x the 80,000 lb limit, which includes the truck itself   script: at least three')
room = 12 * 12 * 30                          # assumed 12 x 12 ft bedroom, 30 lb per square foot
print(f'bedroom: {room:,} lb = {room*LB/G:,.0f} pennies = ${room*LB/G/100:,.0f}   script: nearly eight thousand dollars')
d = n / 3600 / 8
print(f'counting: {d:,.0f} days of 8 hours = {d/365.25:.2f} years   script: almost four years')
# sizes for the pictures (nothing here is spoken). Loose coins fill about 60% of the space they are in
import math
v = math.pi * 9.525**2 * 1.52 / 1e9 / .6     # cubic metres for one loose penny
V = n * v; h = (3 * V / (math.pi * 1.2**2))**(1/3)
print(f'whole pile: {V:.0f} cubic metres = a cone about {h:.1f} m high and {2.4*h:.1f} m wide   picture: taller than the hero, lower than the house')
print(f'bedroom at the limit: {room*LB/G*v/(3.6576**2)*100:.1f} cm deep   picture: only up to the ankles')
