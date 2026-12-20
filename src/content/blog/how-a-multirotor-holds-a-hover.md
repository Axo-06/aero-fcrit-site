---
title: "How a multirotor holds a hover"
summary: "A hovering drone is never actually still. Here is how the flight controller, sensors and PID loops keep it there."
date: 2026-12-20
author: "Aero FCRIT Avionics"
authorRole: "Team Thestral · Avionics"
category: "UAV Tech"
tags: [multirotor, avionics, pid, flight-controller]
cover: /images/blog/aero-fcrit-logo.png
coverAlt: "Aero FCRIT club logo"
featured: false
draft: false
---

A multirotor hovering in mid-air looks calm, but it is constantly correcting itself. A quadcopter is naturally unstable: left alone for a fraction of a second, it tips over. Staying level takes hundreds of small corrections every second, made by the flight controller.

## The control loop in one picture

Every cycle, the flight controller does the same three things:

1. **Sense** how the drone is tilted and moving.
2. **Compare** that with what the pilot (or autopilot) wants.
3. **Correct** by changing the speed of each motor.

This repeats fast. Typical flight controllers run their attitude loop at 1 kHz or more, so a correction happens every millisecond.

> [!KEY]
> A hover is not a state of rest. It is a stable loop: measure, compare, correct, thousands of times per minute.

## What the drone senses

### The IMU

The inertial measurement unit combines a gyroscope and an accelerometer. The gyroscope measures how fast the drone is rotating. The accelerometer measures acceleration, including gravity, which tells the controller which way is down.

### Altitude and position

Holding a position needs more than tilt. Common sensors are:

- **Barometer** for altitude, from air pressure.
- **GPS** for position outdoors.
- **Optical flow and rangefinder** for holding still indoors or close to the ground.
- **Magnetometer** for heading.

The controller blends these readings into one estimate of where the drone is and how it is moving. This is called sensor fusion.

## Turning errors into motor commands

The core of the correction is the **PID controller**. It looks at the error, the difference between the angle you want and the angle you have, in three ways:

| Term | What it looks at | What it does |
| --- | --- | --- |
| P (proportional) | The current error | Pushes back harder the further off you are |
| I (integral) | Error built up over time | Removes slow drift and steady offsets |
| D (derivative) | How fast the error is changing | Damps motion and prevents overshoot |

The three results are added together and mixed into a speed command for each of the four motors. To tilt forward, the rear motors speed up slightly and the front motors slow down.

> [!TIP]
> If a drone wobbles quickly in a hover, the P gain is often too high. If it drifts slowly or sags, look at the I term.

## A simple example of the logic

Here is the idea in a few lines of pseudocode:

```python
error = target_angle - measured_angle
integral += error * dt
derivative = (error - last_error) / dt

output = Kp * error + Ki * integral + Kd * derivative
last_error = error
```

Real flight controllers add filtering, limits and anti-windup protection to this, but the structure is the same.

> [!WARNING]
> Never tune PID gains on a drone with the propellers on while holding it by hand. Test on a secured rig or with props removed until the response is safe.

## Why this matters for us

Stable hover is the base for everything our multirotor does: precise payload drops, smooth video, and safe landings in competition. A well-tuned controller is what lets our pilots fly the course instead of fighting the aircraft.

> Staying still is the hardest thing a drone does.

Want to be part of the build? [Join the club](/contact?type=general) or read more about [our projects](/projects).