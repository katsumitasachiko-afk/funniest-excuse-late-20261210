"""Write the selected one-line excuse to the requested output directory."""

import os
from pathlib import Path


SCRIPT_DIR = Path(__file__).resolve().parent


def main() -> None:
    sentence = (SCRIPT_DIR / "sentence.txt").read_bytes().decode("utf-8")
    if not sentence.strip() or not 1 <= len(sentence) <= 119:
        raise ValueError("The excuse must contain 1 to 119 characters of nonblank text.")
    if not sentence.isascii():
        raise ValueError("The excuse must contain only ASCII characters.")
    if sentence.splitlines() != [sentence]:
        raise ValueError("The excuse must be exactly one line without a line ending.")

    output_dir = Path(os.environ.get("MAKEFUN_OUTPUT_DIR", "output"))
    if not output_dir.is_absolute():
        output_dir = SCRIPT_DIR / output_dir
    output_dir = output_dir.resolve()
    output_dir.mkdir(parents=True, exist_ok=True)
    (output_dir / "entry.txt").write_bytes((sentence + "\n").encode("utf-8"))


if __name__ == "__main__":
    main()
