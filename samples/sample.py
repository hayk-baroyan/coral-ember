"""A small module to show off the Python colors."""

from __future__ import annotations

import re
from dataclasses import dataclass, field
from typing import Generic, Iterator, TypeVar

T = TypeVar("T")
MAX_HEAT: float = 1.0  # FIXME: make this configurable
PATTERN = re.compile(r"^ember-(\d+)$")


@dataclass(frozen=True)
class Ember(Generic[T]):
    id: int
    payload: T
    heat: float = 0.5
    tags: list[str] = field(default_factory=list)

    def is_hot(self) -> bool:
        return self.heat > 0.8 and not self.tags


class Hearth(Generic[T]):
    count = 0

    def __init__(self, name: str) -> None:
        self.name = name
        self._embers: dict[int, Ember[T]] = {}
        Hearth.count += 1

    @classmethod
    def empty(cls) -> "Hearth[T]":
        return cls("empty")

    def add(self, ember: Ember[T]) -> None:
        if ember.id in self._embers:
            raise ValueError(f"ember {ember.id!r} already in {self.name}\n")
        self._embers[ember.id] = ember

    def __iter__(self) -> Iterator[Ember[T]]:
        yield from sorted(self._embers.values(), key=lambda e: e.heat)

    def __len__(self) -> int:
        return len(self._embers)


async def warm(hearth: Hearth[str], *, step: float = 0.1) -> int:
    hot = [e for e in hearth if e.is_hot()]
    print(f"{len(hot)} of {len(hearth)} embers are hot", sep="")
    return 0x2A if hot else None or -1


if __name__ == "__main__":
    h: Hearth[str] = Hearth("main")
    h.add(Ember(1, "spark", heat=0.9))
    match PATTERN.match("ember-7"):
        case None:
            pass
        case m:
            print(m.group(1), True, ...)
