---
title: "A Rubik's cube, some bit shifts, and the bus ride home"
date: "2026-10-02"
description: "The best part of building my cube solver was coming up with a representation of my own, on bus rides home."
draft: false
---

I'm bad at solving Rubik's cubes, so naturally I decided to write a program that could solve one. A very reasonable amount of extra work to avoid practicing.

I used to work on [CubeSolver](https://github.com/ShahriarAhnaf/CubeSolver) on my bus rides home. The best part of coding it was trying to come up with my own way to represent the cube using bit shifts.

A cube has faces and colors. My program needed numbers. Figuring out how to get from one to the other was a problem I could spend a bus ride working on.

## Making up my own representation

A cube looks simple enough until you try to put it in memory. What do you store? How do you pick out one sticker? When you turn a face, where does everything go?

I wanted to work out a representation myself. This is the ASCII layout from [my header file](https://github.com/ShahriarAhnaf/CubeSolver/blob/67796f5a34653f2ea4870553bf978b9a8a89c76e/Core/Inc/Cube.h), with the comment markers removed:

```text
The sides:

   U
 L F R B
   D

Color wise:

         W W W
         W W W
         W W W

 B B B   R R R   G G G   O O O
 B B B   R R R   G G G   O O O
 B B B   R R R   G G G   O O O

         Y Y Y
         Y Y Y
         Y Y Y

Index wise per face:

            0  1  2
            7     3
            6  5  4

Centers:

   0
 1 2 3 4
   5
```

The useful detail is the numbering around each face. The eight non-center stickers form a clockwise ring. Each sticker's color gets one byte, so that ring fits inside a single 64-bit integer. The center stays fixed during a face turn and isn't packed into that ring.

Here is how those positions sit in the integer, from the most significant byte to the least significant:

```text
Position:  [ 0 ][ 1 ][ 2 ][ 3 ][ 4 ][ 5 ][ 6 ][ 7 ]
Bit range: 63:56 55:48 47:40 39:32 31:24 23:16 15:8  7:0
```

A mask picks out a sticker's byte; a shift brings it down to a color value. But the fun part is what this layout does for turning a face.

## A turn is a bit rotation

A clockwise quarter-turn moves each sticker two places around that ring. Using letters to track the original stickers:

```text
Before                  After clockwise turn

 A B C                   G H A
 H . D                   F . B
 G F E                   E D C

Packed before: [ A ][ B ][ C ][ D ][ E ][ F ][ G ][ H ]
Packed after:  [ G ][ H ][ A ][ B ][ C ][ D ][ E ][ F ]
```

Two bytes are 16 bits. Shift the integer right by 16, then wrap the two bytes that fell off back around to the top. Here is the operation from `generic_turn`, with the constants written out and comments added:

```cpp
static uint64_t generic_turn(uint64_t face) {
    uint64_t temp = face & 0xFFFFULL; // Save the last two stickers.
    face >>= 16;                    // Move the other six down.
    temp <<= 48;                    // Wrap the saved two to the top.
    return face | temp;             // Combine them.
}
```

The reverse turn does the opposite: save the top two bytes, shift left by 16, and wrap the saved bytes to the bottom. [Both helpers are in Cube.cpp.](https://github.com/ShahriarAhnaf/CubeSolver/blob/67796f5a34653f2ea4870553bf978b9a8a89c76e/Core/src/Cube.cpp)

That rotates the face itself. A real cube turn also moves stickers on the four neighboring faces.

For the upper face, those are the top rows of the left, front, right, and back faces. Positions `0`, `1`, and `2` are the top row in each packed integer, so the mask is `0xFFFFFF0000000000`: keep the top three bytes.

```text
After a U turn, each top row comes from:

 L <- F <- R <- B <- old L

The other five stickers on each side face stay where they were.
```

This is one iteration of the code in `U`, with the face indices labeled:

```cpp
faces[0] = generic_turn(faces[0]); // Rotate U itself.
uint64_t anti_mask = ~mask_upper;
uint64_t temp = faces[1];         // Save old L before overwriting it.

faces[1] &= anti_mask; faces[1] |= (faces[2] & mask_upper); // L <- F
faces[2] &= anti_mask; faces[2] |= (faces[3] & mask_upper); // F <- R
faces[3] &= anti_mask; faces[3] |= (faces[4] & mask_upper); // R <- B
faces[4] &= anti_mask; faces[4] |= (temp & mask_upper);     // B <- old L
```

Each `&= anti_mask` clears the destination row. Each `|=` puts the incoming row into that space. The temporary copy keeps the original left row available for the final swap.

I liked that choosing where the bits went made a physical movement fall out of a few shifts and masks. I could look at the cube, look at the integer, and work through how one became the other.

That was my favorite part of the project. Before I had a solver, I already had this little problem of how to make a cube exist in code, and I was having fun figuring it out on the way home.

## Taking the long way on purpose

There's a funny tension in the project: I wanted the basic operations to be efficient, but I was happy for the solution to take extra moves.

The method mattered to me. If the program solved the whole thing in a sequence I couldn't follow, I'd still want to know what happened between the scramble and the answer.

The [revived solver](https://github.com/ShahriarAhnaf/CubeSolver/pull/19) works through a beginner-style progression: the cross, corners and middle edges, then the last layer. It doesn't reproduce every decision I'd make with a cube in my hands, but the stages give me something recognizable to watch.

![CubeSolver running in OpenGL, with the cube and rotation controls visible.](/images/cube-demo.png)

In the current version, pressing `M` scrambles the cube and `Space` starts the solve. Each stage animates as the solver finishes it. The [README has a recording](https://github.com/ShahriarAhnaf/CubeSolver#scramble-and-solve).

Being able to watch that happen is a big part of the satisfaction. I can see what the program has accomplished and what it's working toward next.

## Making it 3D

I used AI for the 3D graphics because I hate linear algebra.

I wanted to see the cube on screen and watch the turns happen. Getting help with that part let me bring the project further along and watch it solve a scramble, stage by stage.

My favorite part is still working out that representation on the bus. Choosing where the bits went and how I'd work with them was already a reason to keep coding, even before the whole thing worked.

## Back to the cube in my hands

The version I eventually want to build would run through glasses, with a camera looking at the cube I'm holding and helping me through the solve. That's still an idea for a future version.

If I'm the one making the turns, the stages become even more useful. Finish the cross. Place the next piece. Understand what I'm working toward before moving on.

For now, the cube is on my screen. I like that the project could eventually come back to where it started: me holding a cube, trying to figure out what to do next.
