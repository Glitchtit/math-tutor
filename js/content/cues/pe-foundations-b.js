// Pre-scripted lecture highlights for pe-foundations, lessons sine-rms and sums-of-sines (format: js/content/cues.js).
export default {
  'pe-foundations/sine-rms': {
    'The horizontal axis is the phase angle alpha, in radians. The phase angle alpha is equal to the angular frequency omega 0, times the time t. At 50 hertz the angular frequency omega 0 is 2 pi times the frequency f: 2 pi times 50, which is 314.16 radians per second.':
      [['The phase angle alpha is equal', '@write'], ['the angular frequency omega 0, times', 'ω0'], ['the frequency f', 'f'], ['which is 314.16', '@done'], ['314.16 radians', '314.16']],
    'One full turn is 2 pi radians, 360 degrees. So one period T is 2 pi divided by the angular frequency omega 0. The 2 pi cancels, and the period T is 1 over the frequency f: 1 over 50, which is 20 milliseconds.':
      [['So one period T', '@write'], ['the period T is 1 over', 'T'], ['which is 20 milliseconds', '@done']],
    'Where is the wave at the time t of 5 milliseconds? The phase angle alpha is 314.16 times 0.005, which is 1.5708 radians. That is pi over 2, and pi over 2 times 180 degrees over pi is 90 degrees: the peak.':
      [['Where is the wave', '@write'], ['The phase angle alpha is 314.16', 'α'], ['1.5708 radians', '1.5708'], ['90 degrees: the peak', '@done']],
    'Solve the peak voltage V p, times the sine of alpha, is equal to the level k. First divide both sides by the peak voltage V p.':
      [['Solve the peak voltage V p', 'Vp'], ['the level k', 'k'], ['by the peak voltage V p', 'Vp']],
    'On the left, the peak voltage V p divided by itself is 1, so the two cancel. The sine of alpha is equal to the level k, divided by the peak voltage V p.':
      [['the peak voltage V p divided by itself', 'Vp'], ['the level k, divided', 'k']],
    'Now take the arc sine of both sides. The arc sine undoes the sine, and the calculator returns the first angle alpha 1, between minus pi over 2 and pi over 2.':
      [['the first angle alpha 1', 'α1']],
    'The sine hump is symmetric about pi over 2, so the falling side reaches the same height at pi minus alpha 1. That is the second angle, alpha 2.':
      [['pi minus alpha 1', 'α1'], ['the second angle, alpha 2', 'α2']],
    'The first angle alpha 1 moves behind pi minus: the second angle alpha 2 is equal to pi minus alpha 1.':
      [['the second angle alpha 2', 'α2']],
    'With numbers: a diode charges a 50 volt battery from a source with a peak voltage V p of 100 volts. It conducts while the source is above the level k of 50 volts.':
      [['a peak voltage V p of 100', 'Vp'], ['the level k of 50', 'k']],
    '50 volts takes the place of the level k, on top.':
      [['the level k', 'k']],
    'And 100 volts takes the place of the peak voltage V p, underneath.':
      [['the peak voltage V p', 'Vp']],
    '50 divided by 100 is 0.5, so the first angle alpha 1 is the arc sine of 0.5.':
      [['is 0.5', '0.5'], ['the first angle alpha 1', 'α1']],
    'The sine of pi over 6, which is 30 degrees, is exactly one half. So the first angle alpha 1 is pi over 6, about 0.5236 radians.':
      [['about 0.5236 radians', '0.5236']],
    'The second angle alpha 2 is pi minus the first angle alpha 1.':
      [['The second angle alpha 2', 'α2'], ['the first angle alpha 1', 'α1']],
    '0.5236 radians takes the place of the first angle alpha 1.':
      [['0.5236 radians', '0.5236']],
    'Pi is about 3.1416, and 3.1416 minus 0.5236 is 2.6180 radians, 150 degrees. The diode conducts from alpha 1 to alpha 2.':
      [['2.6180 radians', '2.6180']],
    'Check: 100 times the sine of 2.6180 is 100 times 0.5, which is 50 volts, the level k.':
      [['50 volts, the level k', 'k']],
    'The rectified wave repeats every pi radians, so its average voltage V a v g is the area under one hump, divided by the width pi. On that hump the sine is never negative, so the absolute value of the sine of alpha is just the sine of alpha.':
      [['average voltage V a v g', 'Vavg']],
    'The peak voltage V p is a constant, so it comes out in front of the integral.':
      [['The peak voltage V p', 'Vp']],
    'The peak voltage V p moves out of the integral, next to 1 over pi.':
      [['The peak voltage V p', 'Vp']],
    '1 plus 1 is 2. The area under one hump of the sine is exactly 2.':
      [['1 plus 1 is 2', '2']],
    'Multiply: 1 over pi, times the peak voltage V p, times 2. The average voltage V a v g is 2 times the peak voltage V p, divided by pi.':
      [['the peak voltage V p, times 2', 'Vp'], ['The average voltage V a v g', 'Vavg']],
    'With numbers: the 230 volt mains has a peak voltage V p of 230 times root 2, which is 325.27 volts.':
      [['a peak voltage V p', 'Vp']],
    '325.27 volts takes the place of the peak voltage V p.':
      [['325.27 volts', '325.27']],
    '2 times 325.27 is 650.54.':
      [['is 650.54', '650.54']],
    '650.54 divided by pi is 207.07 volts: the average voltage V a v g of the rectified mains.':
      [['207.07 volts', '207.07'], ['the average voltage V a v g', 'Vavg']],
    'Check with the area: a rectangle 207.07 volts high and pi wide has the area 650.5, which is 2 times the peak, the area of one hump.':
      [['207.07 volts high', '207.07']],
    'That is an identity: the sine of alpha, squared, is equal to one half, minus one half times the cosine of 2 alpha. Over a full period the cosine of 2 alpha averages to 0, so the average of the sine squared is one half.':
      [['That is an identity', '@write'], ['sine squared is one half', '@done']],
    'The R M S voltage V r m s is the square root of the average of the voltage v squared, over one period. Put in the voltage v.':
      [['The R M S voltage V r m s', 'Vrms'], ['the voltage v squared', 'v']],
    'The peak voltage V p, times the sine of alpha, slides in for the voltage v.':
      [['The peak voltage V p', 'Vp']],
    'Square the product: the peak voltage V p squared, times the sine of alpha squared.':
      [['the peak voltage V p squared', 'Vp']],
    'The peak voltage V p squared is a constant, so it comes out in front of the integral.':
      [['The peak voltage V p squared', 'Vp']],
    'The peak voltage V p squared moves out in front, under the root.':
      [['The peak voltage V p squared', 'Vp']],
    'The square root of the peak voltage V p squared is the peak voltage V p itself.':
      [['the peak voltage V p itself', 'Vp']],
    'Multiply: the R M S voltage V r m s is the peak voltage V p, divided by root 2.':
      [['the R M S voltage V r m s', 'Vrms'], ['the peak voltage V p', 'Vp']],
    'With numbers: the mains peak voltage V p of 325.27 volts.':
      [['peak voltage V p', 'Vp']],
    '325.27 divided by root 2, 1.4142, is 230 volts: the R M S voltage V r m s of the mains.':
      [['is 230 volts', '230'], ['the R M S voltage V r m s', 'Vrms']],
    'Check: root 2 times 230 is 325.27 volts. So 230 volts R M S and 230 root 2 volts peak are the same wave.':
      [['is 325.27 volts', '325.27']],
    'Right: 33.94 volts peak and 21.61 volts average. To sum up: the phase angle alpha is the angular frequency omega 0 times t, a level is reached at alpha 1 and at pi minus alpha 1, the rectified average voltage V a v g is 2 times the peak voltage V p over pi, and the R M S voltage V r m s is that peak divided by root 2.':
      [['To sum up', '@write'], ['the angular frequency omega 0', 'ω0'], ['at alpha 1', 'α1'], ['average voltage V a v g', 'Vavg'], ['the peak voltage V p over pi', 'Vp'], ['the R M S voltage V r m s', 'Vrms']],
  },
  'pe-foundations/sums-of-sines': {
    'A square-wave inverter switches its output between plus and minus the DC voltage V d c. Fourier says that square wave is a sum of sines. By the end of this lesson you can read this sum, find every harmonic amplitude V n, and work out the total harmonic distortion, T H D.':
      [['A square-wave inverter', '@write'], ['total harmonic distortion', 'THD']],
    'The harmonic number n counts the cycles per fundamental cycle, so the frequency of harmonic n, f n, is n times the fundamental frequency f 0. First the 7th harmonic of 50 hertz.':
      [['the frequency of harmonic n, f n', 'fn'], ['the fundamental frequency f 0', 'f0']],
    '7 takes the place of the harmonic number n.':
      [['7 takes', '7']],
    'And 50 hertz takes the place of the fundamental frequency f 0.':
      [['50 hertz', '50']],
    '7 times 50 is 350 hertz.':
      [['350 hertz', '350']],
    'Now backwards: which harmonic sits at 650 hertz? Put 650 in for the harmonic frequency f n, and 50 for the fundamental frequency f 0.':
      [['the harmonic frequency f n', 'fn'], ['the fundamental frequency f 0', 'f0']],
    '650 takes the place of the harmonic frequency f n.':
      [['650 takes', '650']],
    'And 50 takes the place of the fundamental frequency f 0.':
      [['And 50', '50']],
    'Divide both sides by 50.':
      [['by 50', '50']],
    'On the right, 50 divided by 50 is 1, so the harmonic number n is left alone.':
      [['the harmonic number n', 'n']],
    '650 divided by 50 is 13: the 13th harmonic. 13 is odd, and that will matter.':
      [['is 13', '13']],
    'Multiply the factor in front, 4 times the DC voltage V d c, divided by pi, into every term of the bracket.':
      [['the DC voltage V d c', 'Vdc']],
    '4 times the DC voltage V d c, over pi, copies itself in front of each term.':
      [['the DC voltage V d c', 'Vdc']],
    'The number in front of the sine of n alpha is the amplitude of harmonic n, V n: 4 times the DC voltage V d c, divided by n times pi, for odd n. Even harmonics never appear: their amplitude is 0.':
      [['amplitude of harmonic n, V n', 'Vn'], ['the DC voltage V d c', 'Vdc']],
    'With numbers: a 400 volt inverter, so the DC voltage V d c is 400 volts. First the fundamental, n equal to 1.':
      [['the DC voltage V d c is 400', 'Vdc']],
    '400 takes the place of the DC voltage V d c.':
      [['400 takes', '400']],
    '4 times 400 is 1600, and 1 times pi is pi.':
      [['is 1600', '1600']],
    '1600 divided by pi is 509.3 volts: the fundamental amplitude V 1 is larger than the DC voltage V d c itself.':
      [['509.3 volts', '509.30'], ['the fundamental amplitude V 1', 'V1']],
    '509.3 divided by 3 is 169.77 volts. This is the 1 over n pattern: the amplitude V n is the fundamental amplitude V 1 divided by n.':
      [['169.77 volts', '169.77']],
    'Check: 3 times 169.77 is 509.3, the fundamental amplitude V 1 again.':
      [['the fundamental amplitude V 1 again', 'V1']],
    'Drawn as a spectrum: one bar per harmonic number n. 509.3 volts at n equal to 1, 169.8 at 3, 101.9 at 5, then 72.8 and 56.6. The even harmonics have no bar.':
      [['Drawn as a spectrum', '@draw'], ['509.3 volts', 'fig:509.3'], ['169.8 at 3', 'fig:169.8'], ['101.9 at 5', 'fig:101.9'], ['then 72.8', 'fig:72.8'], ['and 56.6', 'fig:56.6']],
    'Right: 150 hertz, the 3rd harmonic. Now the distortion. The total harmonic distortion T H D is the square root of the sum of the squares of the harmonic amplitudes V 2, V 3 and so on, divided by the fundamental amplitude V 1. Times 100 percent, it is a percentage.':
      [['The total harmonic distortion T H D is', '@write'], ['harmonic amplitudes V 2, V 3', ['V2', 'V3']], ['the fundamental amplitude V 1', 'V1'], ['it is a percentage', '@done']],
    'For a square wave, up to the 9th harmonic. The even harmonics are 0. Each odd amplitude is the fundamental amplitude V 1 divided by its harmonic number.':
      [['the fundamental amplitude V 1', 'V1']],
    'Square each fraction: the top becomes the fundamental amplitude V 1 squared, and the bottoms become 9, 25, 49 and 81.':
      [['the fundamental amplitude V 1 squared', 'V1']],
    'Every term holds the fundamental amplitude V 1 squared, so take it out of the sum as a common factor.':
      [['the fundamental amplitude V 1 squared', 'V1']],
    'The square root of the fundamental amplitude V 1 squared is the fundamental amplitude V 1.':
      [['is the fundamental amplitude V 1', 'V1']],
    'The fundamental amplitude V 1 on top and below cancel. The T H D of a square wave depends only on its shape, not on the DC voltage V d c.':
      [['The fundamental amplitude V 1', 'V1']],
    '169.77 takes the place of the 3rd harmonic amplitude V 3.':
      [['169.77', '169.77']],
    '101.86 takes the place of V 5.':
      [['101.86', '101.86']],
    '72.76 takes the place of V 7.':
      [['72.76', '72.76']],
    '56.59 takes the place of V 9.':
      [['56.59', '56.59']],
    'And 509.3 goes underneath, for the fundamental amplitude V 1.':
      [['509.3', '509.30']],
    'Square each amplitude: 28822, 10375, 5294 and 3202.':
      [['28822', '28822']],
    'Add the squares: 47693.':
      [['47693', '47693']],
    'The square root of 47693 is 218.39 volts.':
      [['218.39 volts', '218.39']],
    '218.39 divided by 509.3 is 0.4288.':
      [['is 0.4288', '0.4288']],
    'Times 100 percent: a T H D of 42.88 percent.':
      [['42.88 percent', '42.88']],
    'Check with the shape-only formula: one ninth plus one twenty-fifth plus one forty-ninth plus one eighty-first is 0.18386, and its square root is 0.4288 again.':
      [['is 0.18386', '0.18386'], ['0.4288 again', '0.4288']],
    'Right: 15 percent, not 21. To sum up: harmonic n sits at n times the fundamental frequency f 0, a square wave holds only odd harmonics with the amplitude V 1 over n, and the T H D is the root of the sum of the squares over the fundamental amplitude V 1.':
      [['To sum up', '@write'], ['the fundamental frequency f 0', 'f0'], ['the amplitude V 1 over n', 'V1'], ['the fundamental amplitude V 1', 'V1']],
  },
};
