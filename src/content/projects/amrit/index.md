---
title: Amrit
description: Proof-of-concept Hindi programming language interpreter in Go, supporting Devanagari + English tokens.
summary: Experimental Hindi programming language interpreter in Go designed around bilingual syntax and accessible language tooling.
publicationDate: 2023-06-27
year: "2023"
rank: 6
href: https://github.com/Suryansh-23/amrit
repo: https://github.com/Suryansh-23/amrit
status: Proof of concept
role: Language design and implementation
stack:
  - Go
  - Interpreters
  - Language tooling
highlights:
  - Supported both Devanagari and English tokens in one interpreter.
  - Explored programming-language accessibility through native-language syntax.
  - Used Go for a compact proof-of-concept implementation.
---

## What it is

Amrit is a small language-design experiment: a Hindi programming language interpreter in Go that accepts both Devanagari and English tokens. The core idea was to see what changes when a programming language is designed around bilingual input instead of assuming English as the only serious developer surface.

## Problem

Most programming tools inherit an English-first assumption all the way down to keywords, syntax examples, and error messages. That works historically, but it also means accessibility conversations often stop at documentation rather than touching the language surface itself.

I wanted to test a narrower question: what does an interpreter look like when native-language syntax is part of the product, not an afterthought?

## What I built

The project implements a compact interpreter in Go with support for both Devanagari and English tokens. That meant thinking through tokenization, parsing, and language ergonomics in a way that stayed small enough for a proof of concept but still answered the real design question.

The implementation is intentionally modest. The value is not in pretending this is a production language; it is in forcing the parser and language surface to handle bilingual syntax cleanly enough that the experiment means something.

## Why it matters

Amrit sits at the intersection of language tooling and accessibility. Even as a prototype, it shows that developer experience is partly a cultural interface problem, not just a compiler problem.

It also reflects a pattern in my work that shows up elsewhere: I like building small technical artifacts that make a systems question easier to inspect directly.
