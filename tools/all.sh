for f in walnut oak painted; do
python3 shelf.py tier $f 4 2.5 72 out/$f-tier.png; python3 shelf.py crown $f 4.4 2.5 56 out/$f-crown.png
python3 shelf.py post $f 4 2.5 56 out/$f-post.png
python3 shelf.py tier $f 13 1.5 64 out/$f-tier-wide.png; python3 shelf.py crown $f 14 1.5 48 out/$f-crown-wide.png
done; echo ALLDONE
