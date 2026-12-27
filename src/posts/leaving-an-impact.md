---
title: 'Leaving an impact'
pubDate: '2026-12-04'
tags: ["Personal"]
---

Before reading this, I suggest reading my last [blog](https://claration.dev/posts/2026-10-3-in-afflication/), I talked a lot about the struggles of maintaining something like [Impactor](https://github.com/claration/impactor). Such as being new to the language its written in, the struggles of developing for it due to its new language, along with having pressure of it having competition.

## I've Decided to Archive Impactor

This will come as a surprise to some, and it's genuinely hard for me to even make this post because of how many people have been relying on this software for sideloading. A lot of work has been done to try and make this the best it could be, like having it easily accessible for Linux users along with having many customization options that other softwares did not contain.

The main reason why I'm leaving Impactor so soon is because I just do not have fun writing for it anymore. It was fun initially, learning the ins and outs of Apple GSA APIs and authentication, macOS sideloading, and learning how profiles work for when signing applications to install to the device afterwards.

The other reason is that it's slowly turning obsolete due to it's competition, I mentioning in my last blog where it was in competition with [iLoader](https://github.com/nab138/iloader), another open-source sideloading application. It's gotten substatially more popularity and attention from sideloader maintainers and contributors due to it's association with SideStore at the very beginning (it wasn't before, but it became recommended in SideStore guides when the ability to automatically download SideStore & LiveContainer was added). Due to the popularity, a lot more fixes for authentication were pushed out way quicker than I could've done with Impactor, leaving Impactor a lot more broken than it. That and along with my dwindling motivation to work on it, due to other reasons, it became extremely hard to constantly work on it.

Impactor needs to be constantly maintained, Apple does a lot of things server-side which constantly breaks authentication, often times actually fighting against how sideloaders are trying to authenticate. Everything related to authentication is undocumented and closed source, many of Impactors authentication techniques are from other people reverse engineering other closed source binary programs. I just can't find myself motivation to try and keep up with it, it's a cat and mouse game, I have other things to do and work on that aren't like this, I do not like fighting against server-side changes, it's not very fun.

Another thing about Impactor is that there's hardly any actual external contributors looking at the project, most of the time nowadays its just some automated AI agent doing fixes that involves no human interaction, I don't want this in software and of course my own open-source projects, I don't wanna spend time doing quality checks when no one is even there to look at them in the first place.

I'm mostly on my own with Impactor nowadays with barely anyone outside of me touching it, and I feel like that it's gonna slowly fade into obscurity because people are switching to a more maintained but less feature complete program. The features Impactor has that others don't are pretty unique to itself, though also having features that are present in closed-source programs like automatically refreshing in the background, but I realize that most people don't even need these. They would rather use something on their phone which essentially does everything already, which I'm definitely not doing!

## Fun With Open Source

The main reason I even do open-source is because I enjoy programming, if I can't have fun with it then there's no reason for me to really work on it. This goes with any project I've made, and can vary between project to project. With Impactor, I've said it was fun at first, which was true, but again it started to take a toll on me personally.

[Feather](https://github.com/claration/feather) was one of these projects at one point, but it was only because of my own poor decisions when structuring and deciding how I would approach the initial rewrite of the project. It was rewritten in SwiftUI, and honestly I regret it genuinely so much. Sure it's "easy", but there's so many abstractions to the point where doing anything remotely complicated requires some stupid fucking workarounds like bridging UIKit. It was only written using this UI framework because I thought it would be easier for people to contribute, and then lead to people contributing more, but I was so wrong.

## Leaving an impact

This is pretty much it with Impactor. I suggest looking for an alternative while it currently still works. But, I think its injection features are still going to be pretty useful for those that need it.

I'm still going to continue working on many of my other projects though, like [Feather](https://github.com/claration/feather). I've actually been working a lot on it recently, I've actually been having fun rewriting it from the ground up to be much faster and use better practices I've been learning throughout the years! If you're wondering, yes, it's written fully in UIKit!

Rust is not for desktop GUI applications, the code will get so fucking ugly to the point of not wanting to work on it.
