---
title: "RideSafe: building a blind-spot monitor for a bicycle"
date: "2026-12-25"
description: "Our Waterloo ECE 498 capstone, my work on the camera and display, and why we replaced a phone video feed with dots on a handlebar map."
draft: false
---

An early version of our capstone put a rear-facing camera feed on a phone. By the end, we had a small display on the handlebars showing dots around a cyclist.

There was more information in the video. The dots asked less of the person riding the bike.

That change is a good place to start the story of RideSafe, our Electrical and Computer Engineering capstone at Waterloo. The idea was to add blind-spot monitoring, directional vibration, and turn signals to an existing bicycle. I worked on it with Bassam El-Naggar, Gurshaan Kooner, Hossein Molavi, and Samer Rustum across ECE 498A and 498B.

## A bicycle with a few more things attached

The rear module carried radar sensors, a camera, lighting, and a microcontroller. The handlebar module had buttons, vibration motors, and the display. Wireless communication connected the two ends of the bike.

The radar sensors monitored the left and right blind spots. A detection could trigger a vibration on the corresponding side of the handlebars. The buttons let the rider request a turn signal, with the rear lights showing that intention to people behind them. An inertial sensor supplied the input for automatic brake lighting.

The camera added another view of what was behind the rider. It ran object detection, estimated where objects were, and sent a compact description forward to the display.

Those were separate jobs. The radar supplied blind-spot alerts; the camera supplied the objects drawn on the map. Calling the screen a radar-style display describes how it looked, rather than which sensor produced its dots.

![RideSafe's rear module mounted on a bicycle rack, with the camera above the rear light strip.](/images/blog/ridesafe-rear-module.jpg)

*The capstone prototype at the symposium, photographed for our team's final report.*

## My part: getting from a camera to something useful

Bassam and I led the camera integration, object detection, LCD implementation, and mobile connectivity. The work crossed over between teammates as we brought the system together. Hossein led wireless communication and the LED component, Gurshaan led the radar software and system tuning, and Samer led the enclosures, circuitry, and soldering.

The camera board was a Realtek AMB82-Mini. We used an existing object detection model; building a detector from scratch wasn't the project. Our work was in connecting its output to the rest of the bicycle.

## Getting a picture out

My commit history has a less polished account of that work. On June 14, 2025, one message reads “https bounding boxes not working.” Another commit later that day ends with “LETS GOO.”

The second patch connects the camera's neural-network stream to the object detector and separates handling the streaming client from processing detections. There are also a lot of print statements: getting an image, checking the detection count, drawing a rectangle, sending a frame. Small steps to find out which part was actually doing something.

By July 16, I had a commit for “running NN properly with distance inference.” That experiment ran object detection on recorded video in Python and estimated a car's distance from its width in the image. It gave us a way to work through the geometry before carrying the idea into the embedded system.

## Turning a bounding box into a position

A bounding box tells you where an object appears in an image. It doesn't directly tell you where to draw that object on a top-down map.

For distance, we used a pinhole-camera approximation:

```text
estimated distance = assumed object width × focal length
                     ----------------------------------
                       detected width in the image
```

The intuition is simple: an object of a given size occupies fewer pixels as it gets farther away. The estimate depends on knowing, or assuming, its real width and calibrating the camera consistently.

That assumption matters. Cars have different widths. A vehicle at an angle presents a different apparent width. A bounding box can include too much background or miss part of the vehicle. A number coming out of the equation doesn't make it a precise measurement.

The object's horizontal position in the image supplied the other part of the display input: its direction relative to the camera.

## Replacing the phone feed

The phone version needed a mounted phone, an app, and a Wi-Fi connection to the camera. It also asked the rider to interpret a video feed.

We moved the riding interface onto a small handlebar LCD. It showed a top-down view with a cyclist marker, range rings, and detected objects. The phone application remained useful as a companion debugging tool, but riding no longer depended on it.

![RideSafe's handlebar LCD showing detected objects as red dots around a blue cyclist marker.](/images/blog/ridesafe-handlebar-display.jpg)

*The handlebar display from our final prototype. The object positions came from camera estimates.*

This also changed what we needed to transmit. The handlebar didn't need a video frame to draw a dot. Each detected object could be represented by two bytes: one for direction and one for estimated distance.

The final packet format allowed up to eight objects, combined with the two radar alert flags in a header byte. At full capacity, that was 17 bytes. The rear controller collected the inputs and forwarded them to the handlebars over Bluetooth Low Energy.

There were still three devices to coordinate, data to interpret, and a screen to update. But we could describe the information crossing each connection much more simply.

## What happens when one part falls behind?

The camera and the radar didn't always have fresh data at the same moment. The final design forwarded radar data on its own when camera data became stale. A delayed camera update shouldn't hold up the blind-spot alerts.

The display had a related problem: incoming Bluetooth data and screen drawing shared object state. The drawing task used a short timeout when acquiring that state and could reuse the previous data rather than wait indefinitely for an update.

These details are easy to leave out of a block diagram. A line between two boxes doesn't say how old its data is, or what the receiving side should do while it waits.

## What we had at the end

We brought a bicycle-mounted prototype to the capstone symposium. Our final report records working radar detection, directional haptic feedback, turn signals, and camera detections on the LCD.

It also records unfinished parts. Brake detection sometimes activated during steady riding. Object classification had false negatives when bounding boxes overlapped. The enclosure provided some splash protection but wasn't sealed, and we hadn't tested the system at extreme temperatures.

Those limits belong in the story alongside the demo. We had built and demonstrated a capstone prototype; establishing reliable behavior across riding conditions would take more testing and revision.

The part I find most useful to look back on is the path from an image to a rider-facing interface. Along the way, we had to decide what a detection meant, how much of it to send, where to draw it, and what to do when an update didn't arrive.

That's a lot of engineering behind a few red dots.

RideSafe is [Project 35 in Waterloo's 2026 ECE capstone showcase](https://uwaterloo.ca/capstone-design/project-abstracts/2026-capstone-design-projects/2026-electrical-and-computer-engineering-capstone-designs#35). Thanks to my teammates and our consultant, Dr. Sagar Naik, for bringing the project together.
