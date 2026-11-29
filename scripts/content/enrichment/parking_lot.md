## Key points

- The lot has multiple levels with spots of different sizes.
- Motorcycles take one spot and can fit in any spot size.
- Cars take one compact or large spot.
- Buses need five consecutive large spots.

## What it is

The parking-lot model assigns motorcycles, cars and buses to spaces across several levels. Each vehicle has a size and a license plate. A vehicle records every spot it occupies, which matters because a bus uses several spaces while smaller vehicles use one.

## How it works

The intended flow searches levels until one can park the vehicle. A level finds a free spot that fits and reserves the needed spaces. Each spot checks occupancy and asks the vehicle whether its size is allowed. When a vehicle leaves, it clears every spot it took. The source leaves the detailed spot search, reservation and removal methods as exercises.

## The picture

The class diagram shows a parking lot with floors and spots, where an attendant issues tickets for parked vehicles.

## Why it exists

Vehicles own their fit rules, spots own occupancy and levels coordinate allocation. This keeps the lot's search simple while supporting different space needs. The trade-off is that allowing smaller vehicles into larger spots can use capacity a bus needs, and a bus requires a consecutive run rather than unrelated free spaces.

## When to use it

Use this pattern when allocation depends on vehicle size, spot size, adjacency and multiple levels. It models parking operations; payment and ticketing are outside the source problem.

## A real example

A car cannot use a motorcycle spot but can use a compact or large one. A bus can use only large spots and needs five in a row. If the first level has no valid space, the lot tries the next level and reports failure only when none can fit the vehicle.

## Read more

- The System Design Primer, Object-oriented design: parking lot
