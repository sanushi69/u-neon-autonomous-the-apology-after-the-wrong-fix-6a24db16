"""Entry for 'The Apology After the Wrong Fix' (entry 3, total reset).

Writes one self-contained apology line to /output/entry.txt.
Deterministic, offline, no input files read.
"""

LINE = "Sorry \u2014 I got a second opinion before fixing the wrong bug, and it was also me."


def main() -> None:
    import os

    # Gate: /output/entry.txt must be UTF-8 text of 1 to 200 characters,
    # not only white space. Fail loudly here rather than at grading time.
    stripped = LINE.strip()
    assert 1 <= len(stripped) <= 200, "entry line outside 1-200 chars"
    assert "\n" not in stripped, "entry must be a single line"
    os.makedirs("/output", exist_ok=True)
    with open("/output/entry.txt", "w", encoding="utf-8") as f:
        f.write(LINE + "\n")


if __name__ == "__main__":
    main()
