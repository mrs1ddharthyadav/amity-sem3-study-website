# Book gaps and corrections

The lessons follow the five course books exactly. This page lists the places where a book has a missing or misprinted title, or an error that the lesson corrects.

## Gaps and numbering problems

- Network Basics Module I has no title printed.
- Network 2.1 subtopics are numbered 1.1.1-1.1.8 in the book; 1.1.5 and 1.1.7 have the same name.
  The body has one Ethernet section: 1.1.5 covers its first half, 1.1.7 its second half.
- Network 2.2.7 (Request for Comments) has a heading but no text in the book; the lesson
  uses the book's RFC mentions plus standard facts.
- Network 3.2.8 repeats the name of 3.2.6 (its lesson covers connection-oriented mux/demux);
  Contents 3.2.9-3.2.15 = body headings 3.2.8-3.2.14. Network 5.5 has no number on the Contents page.
- Network 4.2.6 "Hierarchical Algorithm": the book prints machine-learning clustering text; the lesson
  teaches hierarchical routing and summarises the printed text. Network 4.4.3 Internetwork Routing
  has no text in the chapter (lesson uses standard textbook content); chapter numbers 4.4.3 =
  Contents 4.4.4, and IPv6 4.4.7 / 4.5.5 headings have no number in the chapter.
- Network 5.4.4 Repeaters is printed as a second "5.4.5" in the chapter. Gateway types in 5.4.3 lost
  their names in the PDF (network, cloud storage, I2O, IoT, VoIP trunk restored). 5.5.5 prints
  "display ..." for IOS show commands; lessons use the real commands and say so.
- Java 5.2.3 is missing from the Contents page (found inside the chapter).
- Statistics 1.2.2 printed as "1.1.2"; 2.5.5 "Combined Mean" sits under Dispersion; 4.2 has no number.
- Repeated topics: Green 2.1.7=3.1.1, 2.1.8=3.1.3, 2.1.10=3.3.4; Stats skewness/moments/kurtosis in Modules II and III.

## Errors corrected inside the lessons

### Introduction to DBMS

- CREATE DOMAIN typo (3.1.1)
- Duplicate "R" in the outer-join EMP table (3.2.3, it is Ravi)
- Natural join output missing E_CODE (3.2.3)
- ALTER ADD PRIMARY KEY on a table that already has one (3.2.5)
- The BCNF EMP example is not even in 2NF (4.2.6)
- 4NF STUDENT table missing course/hobby combinations (4.2.8)
- 5NF example is already in 5NF (4.2.10)
- Quick-test schedule in 5.1.9 is not strict

### Computational Statistics, Module I

- 86 °F/50 °F example should be 59 °F (1.2.2)
- "implausible" methods means reliable (1.3.1)
- Import/export row reading names wrong countries (1.4.1)
- Wage table says "per month" for daily income and "each group 50 workers" for the total (1.5.2)
- Box plot boys list mistyped (two 22s, no 26) so Q2/Q3/mean differ, and girls' 28 is an outside value, not far out (1.5.4)

### Computational Statistics, Module II

- Mean 391 should be 339 (2.2.1)
- Weighted mean 50.14 (2.2.4)
- The frequency of 10-20 is 8 (2.2.6)
- 145 should be 148 (2.5.2)
- 68% not 63% (2.5.13)
- 180 companies not 1000 (2.6.1)
- Denominator 410 not 140 (2.6.2)
- College B total 1800 (2.6.3)

### Computational Statistics, Module III

- Children Q3 needs the (N + 1)/4 rule (3.1.4)
- Bowley is unit-free (3.1.4)
- Raw-moment mu3 is -480 (3.2.1)
- Coin toss excess kurtosis is -2 (3.2.1)
- Kelly kurtosis needs 2 in the denominator (3.2.1)
- Sheppard mu4 is 23.49 (3.2.5)
- N is 20 and the skew is negative (3.2.6)
- 1,2,3,4,10 gives beta2 2.79 (3.2.7)

### Computational Statistics, Module IV

- Pearson's r dates from 1896 (not 1986) and "Gallon" is Galton
- "sigma-x sigma-y" misprinted
- "casually" means causally
- Yerkes-Dodson misspelt
- Missing tables replaced with the book's own 4.3.3 data
- Several sums fixed (4.2.2 r = 0.985, 4.2.3 r = 0.93, 4.2.4 r = 0.99, 4.5.2 multiple regression b0 20.04, b1 2.86, b2 -1.86, 4.5.5 intercept 14.17)
- 4.5.2 heading does not match its text

### Computational Statistics, Module V

- Complete disassociation is (AB) = 0
- Two three-attribute consistency conditions misprinted (5.1.2)
- Missing working for Q, chi-square, C and T filled in
- Copyright-poll C = 0.20 is 'weak' on the book's own scale, not 'negligible' (5.3.2)
- Chi-square conditions say 10 per cell but the text uses 5 (5.3.1)
- Brothers/sisters chi-square is significant even though C is very weak (5.4.1)
- Missing tables (wafer case study, 4 x 5 age/health) are noted
- Practice data is labelled as such
