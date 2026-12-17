import type { Standard } from './index'
// Strength Level, metric tables by body mass. Under one repetition is encoded as zero.
export const tables: Standard[] = [
  {
    source: 'https://strengthlevel.com/strength-standards/bench-press/kg',
    version: 'sl-2026-12-17',
    exerciseId: 'bench',
    sex: 'male',
    metric: 'e1rmKg',
    rows: [
      {
        bodyKg: 50,
        thresholds: [27, 41, 58, 78, 101],
      },
      {
        bodyKg: 55,
        thresholds: [32, 47, 65, 87, 110],
      },
      {
        bodyKg: 60,
        thresholds: [37, 53, 72, 95, 119],
      },
      {
        bodyKg: 65,
        thresholds: [42, 59, 79, 102, 128],
      },
      {
        bodyKg: 70,
        thresholds: [47, 64, 85, 110, 136],
      },
      {
        bodyKg: 75,
        thresholds: [51, 70, 92, 117, 144],
      },
      {
        bodyKg: 80,
        thresholds: [56, 75, 98, 124, 151],
      },
      {
        bodyKg: 85,
        thresholds: [60, 80, 104, 130, 158],
      },
      {
        bodyKg: 90,
        thresholds: [65, 85, 109, 137, 165],
      },
      {
        bodyKg: 95,
        thresholds: [69, 90, 115, 143, 172],
      },
      {
        bodyKg: 100,
        thresholds: [73, 95, 120, 149, 179],
      },
      {
        bodyKg: 105,
        thresholds: [77, 99, 125, 155, 185],
      },
      {
        bodyKg: 110,
        thresholds: [81, 104, 131, 160, 191],
      },
      {
        bodyKg: 115,
        thresholds: [85, 108, 135, 166, 197],
      },
      {
        bodyKg: 120,
        thresholds: [89, 113, 140, 171, 203],
      },
      {
        bodyKg: 125,
        thresholds: [93, 117, 145, 176, 209],
      },
      {
        bodyKg: 130,
        thresholds: [97, 121, 150, 181, 214],
      },
      {
        bodyKg: 135,
        thresholds: [100, 125, 154, 186, 220],
      },
      {
        bodyKg: 140,
        thresholds: [104, 129, 158, 191, 225],
      },
    ],
  },
  {
    source: 'https://strengthlevel.com/strength-standards/bench-press/kg',
    version: 'sl-2026-12-17',
    exerciseId: 'bench',
    sex: 'female',
    metric: 'e1rmKg',
    rows: [
      {
        bodyKg: 40,
        thresholds: [10, 19, 33, 49, 68],
      },
      {
        bodyKg: 45,
        thresholds: [12, 22, 36, 54, 74],
      },
      {
        bodyKg: 50,
        thresholds: [14, 25, 40, 58, 79],
      },
      {
        bodyKg: 55,
        thresholds: [17, 28, 44, 62, 84],
      },
      {
        bodyKg: 60,
        thresholds: [19, 31, 47, 66, 88],
      },
      {
        bodyKg: 65,
        thresholds: [21, 33, 50, 70, 92],
      },
      {
        bodyKg: 70,
        thresholds: [22, 36, 53, 74, 96],
      },
      {
        bodyKg: 75,
        thresholds: [24, 38, 56, 77, 100],
      },
      {
        bodyKg: 80,
        thresholds: [26, 40, 59, 80, 104],
      },
      {
        bodyKg: 85,
        thresholds: [28, 43, 61, 83, 107],
      },
      {
        bodyKg: 90,
        thresholds: [30, 45, 64, 86, 111],
      },
      {
        bodyKg: 95,
        thresholds: [31, 47, 66, 89, 114],
      },
      {
        bodyKg: 100,
        thresholds: [33, 49, 69, 92, 117],
      },
      {
        bodyKg: 105,
        thresholds: [35, 51, 71, 94, 120],
      },
      {
        bodyKg: 110,
        thresholds: [36, 53, 73, 97, 123],
      },
      {
        bodyKg: 115,
        thresholds: [38, 54, 75, 99, 126],
      },
      {
        bodyKg: 120,
        thresholds: [39, 56, 77, 102, 128],
      },
    ],
  },
  {
    source: 'https://strengthlevel.com/strength-standards/squat/kg',
    version: 'sl-2026-12-17',
    exerciseId: 'squat',
    sex: 'male',
    metric: 'e1rmKg',
    rows: [
      {
        bodyKg: 50,
        thresholds: [36, 55, 78, 106, 137],
      },
      {
        bodyKg: 55,
        thresholds: [43, 63, 88, 118, 150],
      },
      {
        bodyKg: 60,
        thresholds: [49, 71, 98, 129, 162],
      },
      {
        bodyKg: 65,
        thresholds: [56, 79, 107, 139, 174],
      },
      {
        bodyKg: 70,
        thresholds: [62, 86, 116, 149, 185],
      },
      {
        bodyKg: 75,
        thresholds: [69, 94, 124, 159, 196],
      },
      {
        bodyKg: 80,
        thresholds: [75, 101, 132, 168, 206],
      },
      {
        bodyKg: 85,
        thresholds: [81, 108, 140, 177, 216],
      },
      {
        bodyKg: 90,
        thresholds: [87, 115, 148, 186, 226],
      },
      {
        bodyKg: 95,
        thresholds: [93, 121, 156, 194, 235],
      },
      {
        bodyKg: 100,
        thresholds: [98, 128, 163, 203, 244],
      },
      {
        bodyKg: 105,
        thresholds: [104, 134, 170, 211, 253],
      },
      {
        bodyKg: 110,
        thresholds: [109, 140, 177, 218, 261],
      },
      {
        bodyKg: 115,
        thresholds: [115, 147, 184, 226, 270],
      },
      {
        bodyKg: 120,
        thresholds: [120, 152, 191, 233, 278],
      },
      {
        bodyKg: 125,
        thresholds: [125, 158, 197, 240, 285],
      },
      {
        bodyKg: 130,
        thresholds: [130, 164, 203, 247, 293],
      },
      {
        bodyKg: 135,
        thresholds: [135, 169, 209, 254, 300],
      },
      {
        bodyKg: 140,
        thresholds: [140, 175, 215, 261, 307],
      },
    ],
  },
  {
    source: 'https://strengthlevel.com/strength-standards/squat/kg',
    version: 'sl-2026-12-17',
    exerciseId: 'squat',
    sex: 'female',
    metric: 'e1rmKg',
    rows: [
      {
        bodyKg: 40,
        thresholds: [19, 34, 53, 76, 102],
      },
      {
        bodyKg: 45,
        thresholds: [23, 38, 58, 82, 110],
      },
      {
        bodyKg: 50,
        thresholds: [26, 42, 63, 88, 116],
      },
      {
        bodyKg: 55,
        thresholds: [29, 46, 68, 94, 123],
      },
      {
        bodyKg: 60,
        thresholds: [32, 49, 72, 99, 129],
      },
      {
        bodyKg: 65,
        thresholds: [35, 53, 76, 104, 134],
      },
      {
        bodyKg: 70,
        thresholds: [37, 56, 80, 109, 140],
      },
      {
        bodyKg: 75,
        thresholds: [40, 59, 84, 113, 145],
      },
      {
        bodyKg: 80,
        thresholds: [42, 62, 88, 117, 149],
      },
      {
        bodyKg: 85,
        thresholds: [45, 65, 91, 121, 154],
      },
      {
        bodyKg: 90,
        thresholds: [47, 68, 94, 125, 158],
      },
      {
        bodyKg: 95,
        thresholds: [49, 71, 98, 129, 162],
      },
      {
        bodyKg: 100,
        thresholds: [52, 74, 101, 132, 166],
      },
      {
        bodyKg: 105,
        thresholds: [54, 76, 104, 136, 170],
      },
      {
        bodyKg: 110,
        thresholds: [56, 79, 107, 139, 174],
      },
      {
        bodyKg: 115,
        thresholds: [58, 81, 109, 142, 177],
      },
      {
        bodyKg: 120,
        thresholds: [60, 83, 112, 145, 181],
      },
    ],
  },
  {
    source: 'https://strengthlevel.com/strength-standards/deadlift/kg',
    version: 'sl-2026-12-17',
    exerciseId: 'deadlift',
    sex: 'male',
    metric: 'e1rmKg',
    rows: [
      {
        bodyKg: 50,
        thresholds: [46, 68, 96, 129, 164],
      },
      {
        bodyKg: 55,
        thresholds: [54, 77, 107, 141, 178],
      },
      {
        bodyKg: 60,
        thresholds: [61, 86, 117, 153, 191],
      },
      {
        bodyKg: 65,
        thresholds: [68, 95, 127, 164, 204],
      },
      {
        bodyKg: 70,
        thresholds: [75, 103, 137, 175, 216],
      },
      {
        bodyKg: 75,
        thresholds: [82, 111, 146, 186, 228],
      },
      {
        bodyKg: 80,
        thresholds: [89, 119, 155, 196, 239],
      },
      {
        bodyKg: 85,
        thresholds: [96, 127, 164, 205, 250],
      },
      {
        bodyKg: 90,
        thresholds: [102, 134, 172, 215, 260],
      },
      {
        bodyKg: 95,
        thresholds: [108, 141, 180, 224, 270],
      },
      {
        bodyKg: 100,
        thresholds: [114, 148, 188, 232, 279],
      },
      {
        bodyKg: 105,
        thresholds: [120, 155, 195, 241, 289],
      },
      {
        bodyKg: 110,
        thresholds: [126, 161, 203, 249, 298],
      },
      {
        bodyKg: 115,
        thresholds: [132, 168, 210, 257, 306],
      },
      {
        bodyKg: 120,
        thresholds: [137, 174, 217, 265, 315],
      },
      {
        bodyKg: 125,
        thresholds: [143, 180, 224, 272, 323],
      },
      {
        bodyKg: 130,
        thresholds: [148, 186, 231, 280, 331],
      },
      {
        bodyKg: 135,
        thresholds: [153, 192, 237, 287, 339],
      },
      {
        bodyKg: 140,
        thresholds: [159, 198, 243, 294, 346],
      },
    ],
  },
  {
    source: 'https://strengthlevel.com/strength-standards/deadlift/kg',
    version: 'sl-2026-12-17',
    exerciseId: 'deadlift',
    sex: 'female',
    metric: 'e1rmKg',
    rows: [
      {
        bodyKg: 40,
        thresholds: [26, 43, 65, 92, 121],
      },
      {
        bodyKg: 45,
        thresholds: [30, 48, 71, 99, 129],
      },
      {
        bodyKg: 50,
        thresholds: [34, 52, 76, 105, 136],
      },
      {
        bodyKg: 55,
        thresholds: [37, 56, 81, 111, 143],
      },
      {
        bodyKg: 60,
        thresholds: [40, 60, 86, 116, 149],
      },
      {
        bodyKg: 65,
        thresholds: [43, 64, 90, 121, 155],
      },
      {
        bodyKg: 70,
        thresholds: [46, 68, 95, 126, 160],
      },
      {
        bodyKg: 75,
        thresholds: [49, 71, 99, 131, 166],
      },
      {
        bodyKg: 80,
        thresholds: [52, 74, 102, 135, 170],
      },
      {
        bodyKg: 85,
        thresholds: [54, 77, 106, 139, 175],
      },
      {
        bodyKg: 90,
        thresholds: [57, 80, 109, 143, 180],
      },
      {
        bodyKg: 95,
        thresholds: [59, 83, 113, 147, 184],
      },
      {
        bodyKg: 100,
        thresholds: [61, 86, 116, 151, 188],
      },
      {
        bodyKg: 105,
        thresholds: [64, 89, 119, 154, 192],
      },
      {
        bodyKg: 110,
        thresholds: [66, 91, 122, 158, 196],
      },
      {
        bodyKg: 115,
        thresholds: [68, 94, 125, 161, 200],
      },
      {
        bodyKg: 120,
        thresholds: [70, 96, 128, 164, 203],
      },
    ],
  },
  {
    source: 'https://strengthlevel.com/strength-standards/military-press/kg',
    version: 'sl-2026-12-17',
    exerciseId: 'military',
    sex: 'male',
    metric: 'e1rmKg',
    rows: [
      {
        bodyKg: 50,
        thresholds: [16, 25, 36, 50, 64],
      },
      {
        bodyKg: 55,
        thresholds: [19, 29, 41, 55, 71],
      },
      {
        bodyKg: 60,
        thresholds: [23, 33, 46, 61, 77],
      },
      {
        bodyKg: 65,
        thresholds: [26, 37, 50, 66, 82],
      },
      {
        bodyKg: 70,
        thresholds: [29, 40, 54, 71, 88],
      },
      {
        bodyKg: 75,
        thresholds: [32, 44, 59, 75, 93],
      },
      {
        bodyKg: 80,
        thresholds: [35, 47, 63, 80, 98],
      },
      {
        bodyKg: 85,
        thresholds: [38, 51, 67, 84, 103],
      },
      {
        bodyKg: 90,
        thresholds: [41, 54, 70, 88, 108],
      },
      {
        bodyKg: 95,
        thresholds: [44, 57, 74, 93, 112],
      },
      {
        bodyKg: 100,
        thresholds: [46, 61, 78, 97, 117],
      },
      {
        bodyKg: 105,
        thresholds: [49, 64, 81, 100, 121],
      },
      {
        bodyKg: 110,
        thresholds: [52, 67, 84, 104, 125],
      },
      {
        bodyKg: 115,
        thresholds: [54, 70, 88, 108, 129],
      },
      {
        bodyKg: 120,
        thresholds: [57, 72, 91, 111, 133],
      },
      {
        bodyKg: 125,
        thresholds: [59, 75, 94, 115, 137],
      },
      {
        bodyKg: 130,
        thresholds: [62, 78, 97, 118, 140],
      },
      {
        bodyKg: 135,
        thresholds: [64, 81, 100, 122, 144],
      },
      {
        bodyKg: 140,
        thresholds: [66, 83, 103, 125, 148],
      },
    ],
  },
  {
    source: 'https://strengthlevel.com/strength-standards/military-press/kg',
    version: 'sl-2026-12-17',
    exerciseId: 'military',
    sex: 'female',
    metric: 'e1rmKg',
    rows: [
      {
        bodyKg: 40,
        thresholds: [9, 15, 23, 32, 43],
      },
      {
        bodyKg: 45,
        thresholds: [11, 17, 25, 35, 46],
      },
      {
        bodyKg: 50,
        thresholds: [12, 19, 27, 38, 49],
      },
      {
        bodyKg: 55,
        thresholds: [13, 20, 29, 40, 52],
      },
      {
        bodyKg: 60,
        thresholds: [15, 22, 31, 42, 54],
      },
      {
        bodyKg: 65,
        thresholds: [16, 24, 33, 44, 57],
      },
      {
        bodyKg: 70,
        thresholds: [17, 25, 35, 46, 59],
      },
      {
        bodyKg: 75,
        thresholds: [18, 27, 37, 48, 61],
      },
      {
        bodyKg: 80,
        thresholds: [20, 28, 38, 50, 63],
      },
      {
        bodyKg: 85,
        thresholds: [21, 29, 40, 52, 65],
      },
      {
        bodyKg: 90,
        thresholds: [22, 31, 41, 54, 67],
      },
      {
        bodyKg: 95,
        thresholds: [23, 32, 43, 55, 69],
      },
      {
        bodyKg: 100,
        thresholds: [24, 33, 44, 57, 71],
      },
      {
        bodyKg: 105,
        thresholds: [25, 34, 45, 58, 72],
      },
      {
        bodyKg: 110,
        thresholds: [26, 35, 47, 60, 74],
      },
      {
        bodyKg: 115,
        thresholds: [27, 36, 48, 61, 76],
      },
      {
        bodyKg: 120,
        thresholds: [28, 37, 49, 63, 77],
      },
    ],
  },
  {
    source: 'https://strengthlevel.com/strength-standards/pull-ups/kg',
    version: 'sl-2026-12-17',
    exerciseId: 'pullup',
    sex: 'male',
    metric: 'reps',
    rows: [
      {
        bodyKg: 50,
        thresholds: [0, 6, 14, 24, 34],
      },
      {
        bodyKg: 55,
        thresholds: [0, 7, 14, 24, 34],
      },
      {
        bodyKg: 60,
        thresholds: [0, 7, 14, 23, 33],
      },
      {
        bodyKg: 65,
        thresholds: [0, 7, 14, 23, 32],
      },
      {
        bodyKg: 70,
        thresholds: [0, 7, 14, 22, 31],
      },
      {
        bodyKg: 75,
        thresholds: [0, 7, 13, 21, 30],
      },
      {
        bodyKg: 80,
        thresholds: [1, 7, 13, 21, 29],
      },
      {
        bodyKg: 85,
        thresholds: [1, 7, 13, 20, 28],
      },
      {
        bodyKg: 90,
        thresholds: [1, 7, 12, 19, 27],
      },
      {
        bodyKg: 95,
        thresholds: [1, 7, 12, 19, 26],
      },
      {
        bodyKg: 100,
        thresholds: [0, 6, 11, 18, 25],
      },
      {
        bodyKg: 105,
        thresholds: [0, 6, 11, 18, 24],
      },
      {
        bodyKg: 110,
        thresholds: [0, 6, 10, 17, 23],
      },
      {
        bodyKg: 115,
        thresholds: [0, 6, 10, 16, 23],
      },
      {
        bodyKg: 120,
        thresholds: [0, 5, 10, 16, 22],
      },
      {
        bodyKg: 125,
        thresholds: [0, 5, 10, 15, 21],
      },
      {
        bodyKg: 130,
        thresholds: [0, 5, 9, 14, 20],
      },
      {
        bodyKg: 135,
        thresholds: [0, 4, 9, 14, 20],
      },
      {
        bodyKg: 140,
        thresholds: [0, 4, 9, 13, 19],
      },
    ],
  },
  {
    source: 'https://strengthlevel.com/strength-standards/pull-ups/kg',
    version: 'sl-2026-12-17',
    exerciseId: 'pullup',
    sex: 'female',
    metric: 'reps',
    rows: [
      {
        bodyKg: 40,
        thresholds: [0, 0, 6, 14, 23],
      },
      {
        bodyKg: 45,
        thresholds: [0, 0, 6, 13, 22],
      },
      {
        bodyKg: 50,
        thresholds: [0, 0, 6, 13, 22],
      },
      {
        bodyKg: 55,
        thresholds: [0, 0, 6, 13, 21],
      },
      {
        bodyKg: 60,
        thresholds: [0, 0, 6, 12, 20],
      },
      {
        bodyKg: 65,
        thresholds: [0, 0, 6, 11, 19],
      },
      {
        bodyKg: 70,
        thresholds: [0, 0, 5, 11, 18],
      },
      {
        bodyKg: 75,
        thresholds: [0, 0, 5, 10, 17],
      },
      {
        bodyKg: 80,
        thresholds: [0, 0, 5, 10, 16],
      },
      {
        bodyKg: 85,
        thresholds: [0, 0, 4, 9, 15],
      },
      {
        bodyKg: 90,
        thresholds: [0, 0, 4, 9, 14],
      },
      {
        bodyKg: 95,
        thresholds: [0, 0, 4, 9, 13],
      },
      {
        bodyKg: 100,
        thresholds: [0, 0, 3, 8, 13],
      },
      {
        bodyKg: 105,
        thresholds: [0, 0, 3, 8, 12],
      },
      {
        bodyKg: 110,
        thresholds: [0, 0, 2, 7, 11],
      },
      {
        bodyKg: 115,
        thresholds: [0, 0, 2, 7, 10],
      },
      {
        bodyKg: 120,
        thresholds: [0, 0, 1, 6, 10],
      },
    ],
  },
  {
    source: 'https://strengthlevel.com/strength-standards/push-ups/kg',
    version: 'sl-2026-12-17',
    exerciseId: 'pushup',
    sex: 'male',
    metric: 'reps',
    rows: [
      {
        bodyKg: 50,
        thresholds: [1, 18, 42, 70, 102],
      },
      {
        bodyKg: 55,
        thresholds: [2, 19, 42, 69, 99],
      },
      {
        bodyKg: 60,
        thresholds: [4, 19, 41, 67, 95],
      },
      {
        bodyKg: 65,
        thresholds: [4, 20, 41, 65, 92],
      },
      {
        bodyKg: 70,
        thresholds: [5, 20, 40, 64, 89],
      },
      {
        bodyKg: 75,
        thresholds: [6, 20, 39, 62, 87],
      },
      {
        bodyKg: 80,
        thresholds: [6, 20, 38, 60, 84],
      },
      {
        bodyKg: 85,
        thresholds: [6, 20, 38, 59, 81],
      },
      {
        bodyKg: 90,
        thresholds: [6, 19, 37, 57, 79],
      },
      {
        bodyKg: 95,
        thresholds: [6, 19, 36, 56, 77],
      },
      {
        bodyKg: 100,
        thresholds: [6, 19, 35, 54, 74],
      },
      {
        bodyKg: 105,
        thresholds: [6, 18, 34, 53, 72],
      },
      {
        bodyKg: 110,
        thresholds: [6, 18, 34, 51, 70],
      },
      {
        bodyKg: 115,
        thresholds: [6, 18, 33, 50, 68],
      },
      {
        bodyKg: 120,
        thresholds: [6, 17, 32, 49, 67],
      },
      {
        bodyKg: 125,
        thresholds: [6, 17, 31, 47, 65],
      },
      {
        bodyKg: 130,
        thresholds: [6, 16, 30, 46, 63],
      },
      {
        bodyKg: 135,
        thresholds: [6, 16, 30, 45, 62],
      },
      {
        bodyKg: 140,
        thresholds: [6, 16, 29, 44, 60],
      },
    ],
  },
  {
    source: 'https://strengthlevel.com/strength-standards/push-ups/kg',
    version: 'sl-2026-12-17',
    exerciseId: 'pushup',
    sex: 'female',
    metric: 'reps',
    rows: [
      {
        bodyKg: 40,
        thresholds: [0, 5, 19, 36, 55],
      },
      {
        bodyKg: 45,
        thresholds: [0, 6, 19, 35, 53],
      },
      {
        bodyKg: 50,
        thresholds: [0, 7, 19, 34, 51],
      },
      {
        bodyKg: 55,
        thresholds: [0, 7, 19, 33, 49],
      },
      {
        bodyKg: 60,
        thresholds: [0, 7, 18, 32, 47],
      },
      {
        bodyKg: 65,
        thresholds: [0, 7, 18, 31, 45],
      },
      {
        bodyKg: 70,
        thresholds: [0, 7, 17, 30, 43],
      },
      {
        bodyKg: 75,
        thresholds: [0, 7, 17, 29, 42],
      },
      {
        bodyKg: 80,
        thresholds: [0, 7, 16, 28, 40],
      },
      {
        bodyKg: 85,
        thresholds: [0, 7, 15, 27, 39],
      },
      {
        bodyKg: 90,
        thresholds: [0, 6, 15, 26, 37],
      },
      {
        bodyKg: 95,
        thresholds: [0, 6, 14, 25, 36],
      },
      {
        bodyKg: 100,
        thresholds: [0, 6, 14, 24, 34],
      },
      {
        bodyKg: 105,
        thresholds: [0, 5, 13, 23, 33],
      },
      {
        bodyKg: 110,
        thresholds: [0, 5, 12, 22, 32],
      },
      {
        bodyKg: 115,
        thresholds: [0, 5, 12, 21, 31],
      },
      {
        bodyKg: 120,
        thresholds: [0, 4, 11, 20, 30],
      },
    ],
  },
  {
    source: 'https://strengthlevel.com/strength-standards/dips/kg',
    version: 'sl-2026-12-17',
    exerciseId: 'dip',
    sex: 'male',
    metric: 'reps',
    rows: [
      {
        bodyKg: 50,
        thresholds: [0, 8, 19, 33, 47],
      },
      {
        bodyKg: 55,
        thresholds: [0, 9, 20, 33, 47],
      },
      {
        bodyKg: 60,
        thresholds: [1, 10, 20, 33, 46],
      },
      {
        bodyKg: 65,
        thresholds: [2, 10, 20, 32, 45],
      },
      {
        bodyKg: 70,
        thresholds: [2, 10, 20, 32, 44],
      },
      {
        bodyKg: 75,
        thresholds: [3, 10, 20, 31, 43],
      },
      {
        bodyKg: 80,
        thresholds: [3, 10, 20, 31, 42],
      },
      {
        bodyKg: 85,
        thresholds: [4, 10, 20, 30, 41],
      },
      {
        bodyKg: 90,
        thresholds: [4, 10, 19, 29, 40],
      },
      {
        bodyKg: 95,
        thresholds: [4, 10, 19, 29, 39],
      },
      {
        bodyKg: 100,
        thresholds: [4, 10, 19, 28, 38],
      },
      {
        bodyKg: 105,
        thresholds: [4, 10, 18, 27, 37],
      },
      {
        bodyKg: 110,
        thresholds: [4, 10, 18, 27, 36],
      },
      {
        bodyKg: 115,
        thresholds: [4, 10, 17, 26, 35],
      },
      {
        bodyKg: 120,
        thresholds: [4, 10, 17, 25, 34],
      },
      {
        bodyKg: 125,
        thresholds: [4, 9, 17, 25, 33],
      },
      {
        bodyKg: 130,
        thresholds: [4, 9, 16, 24, 32],
      },
      {
        bodyKg: 135,
        thresholds: [4, 9, 16, 24, 32],
      },
      {
        bodyKg: 140,
        thresholds: [3, 9, 15, 23, 31],
      },
    ],
  },
  {
    source: 'https://strengthlevel.com/strength-standards/dips/kg',
    version: 'sl-2026-12-17',
    exerciseId: 'dip',
    sex: 'female',
    metric: 'reps',
    rows: [
      {
        bodyKg: 40,
        thresholds: [0, 0, 9, 20, 33],
      },
      {
        bodyKg: 45,
        thresholds: [0, 0, 9, 20, 32],
      },
      {
        bodyKg: 50,
        thresholds: [0, 0, 9, 20, 31],
      },
      {
        bodyKg: 55,
        thresholds: [0, 1, 10, 19, 30],
      },
      {
        bodyKg: 60,
        thresholds: [0, 1, 9, 19, 29],
      },
      {
        bodyKg: 65,
        thresholds: [0, 2, 9, 18, 28],
      },
      {
        bodyKg: 70,
        thresholds: [0, 2, 9, 18, 27],
      },
      {
        bodyKg: 75,
        thresholds: [0, 2, 9, 17, 26],
      },
      {
        bodyKg: 80,
        thresholds: [0, 1, 9, 16, 25],
      },
      {
        bodyKg: 85,
        thresholds: [0, 1, 8, 16, 24],
      },
      {
        bodyKg: 90,
        thresholds: [0, 1, 8, 15, 23],
      },
      {
        bodyKg: 95,
        thresholds: [0, 1, 8, 14, 22],
      },
      {
        bodyKg: 100,
        thresholds: [0, 1, 7, 14, 21],
      },
      {
        bodyKg: 105,
        thresholds: [0, 0, 7, 13, 20],
      },
      {
        bodyKg: 110,
        thresholds: [0, 0, 7, 12, 20],
      },
      {
        bodyKg: 115,
        thresholds: [0, 0, 6, 12, 19],
      },
      {
        bodyKg: 120,
        thresholds: [0, 0, 6, 11, 18],
      },
    ],
  },
  {
    source: 'https://strengthlevel.com/strength-standards/incline-bench-press/kg',
    version: 'sl-2026-12-17',
    exerciseId: 'incline',
    sex: 'male',
    metric: 'e1rmKg',
    rows: [
      {
        bodyKg: 50,
        thresholds: [22, 34, 49, 66, 86],
      },
      {
        bodyKg: 55,
        thresholds: [27, 40, 56, 74, 94],
      },
      {
        bodyKg: 60,
        thresholds: [32, 45, 62, 82, 103],
      },
      {
        bodyKg: 65,
        thresholds: [36, 51, 69, 89, 111],
      },
      {
        bodyKg: 70,
        thresholds: [41, 56, 75, 96, 119],
      },
      {
        bodyKg: 75,
        thresholds: [45, 61, 81, 103, 126],
      },
      {
        bodyKg: 80,
        thresholds: [50, 66, 87, 109, 134],
      },
      {
        bodyKg: 85,
        thresholds: [54, 71, 92, 116, 141],
      },
      {
        bodyKg: 90,
        thresholds: [58, 76, 98, 122, 147],
      },
      {
        bodyKg: 95,
        thresholds: [62, 81, 103, 128, 154],
      },
      {
        bodyKg: 100,
        thresholds: [66, 86, 108, 134, 160],
      },
      {
        bodyKg: 105,
        thresholds: [70, 90, 113, 139, 166],
      },
      {
        bodyKg: 110,
        thresholds: [74, 94, 118, 145, 172],
      },
      {
        bodyKg: 115,
        thresholds: [78, 99, 123, 150, 178],
      },
      {
        bodyKg: 120,
        thresholds: [82, 103, 128, 155, 184],
      },
      {
        bodyKg: 125,
        thresholds: [85, 107, 132, 160, 189],
      },
      {
        bodyKg: 130,
        thresholds: [89, 111, 137, 165, 195],
      },
      {
        bodyKg: 135,
        thresholds: [93, 115, 141, 170, 200],
      },
      {
        bodyKg: 140,
        thresholds: [96, 119, 145, 175, 205],
      },
    ],
  },
  {
    source: 'https://strengthlevel.com/strength-standards/incline-bench-press/kg',
    version: 'sl-2026-12-17',
    exerciseId: 'incline',
    sex: 'female',
    metric: 'e1rmKg',
    rows: [
      {
        bodyKg: 40,
        thresholds: [7, 15, 26, 40, 57],
      },
      {
        bodyKg: 45,
        thresholds: [9, 17, 29, 45, 62],
      },
      {
        bodyKg: 50,
        thresholds: [11, 20, 33, 49, 67],
      },
      {
        bodyKg: 55,
        thresholds: [12, 22, 36, 53, 72],
      },
      {
        bodyKg: 60,
        thresholds: [14, 25, 39, 56, 76],
      },
      {
        bodyKg: 65,
        thresholds: [16, 27, 42, 60, 80],
      },
      {
        bodyKg: 70,
        thresholds: [18, 29, 45, 63, 84],
      },
      {
        bodyKg: 75,
        thresholds: [20, 32, 47, 66, 87],
      },
      {
        bodyKg: 80,
        thresholds: [21, 34, 50, 69, 91],
      },
      {
        bodyKg: 85,
        thresholds: [23, 36, 52, 72, 94],
      },
      {
        bodyKg: 90,
        thresholds: [24, 38, 55, 75, 97],
      },
      {
        bodyKg: 95,
        thresholds: [26, 40, 57, 78, 101],
      },
      {
        bodyKg: 100,
        thresholds: [28, 42, 59, 80, 104],
      },
      {
        bodyKg: 105,
        thresholds: [29, 43, 62, 83, 106],
      },
      {
        bodyKg: 110,
        thresholds: [30, 45, 64, 85, 109],
      },
      {
        bodyKg: 115,
        thresholds: [32, 47, 66, 88, 112],
      },
      {
        bodyKg: 120,
        thresholds: [33, 49, 68, 90, 114],
      },
    ],
  },
  {
    source: 'https://strengthlevel.com/strength-standards/romanian-deadlift/kg',
    version: 'sl-2026-12-17',
    exerciseId: 'rdl',
    sex: 'male',
    metric: 'e1rmKg',
    rows: [
      {
        bodyKg: 50,
        thresholds: [32, 51, 76, 106, 140],
      },
      {
        bodyKg: 55,
        thresholds: [37, 58, 85, 117, 152],
      },
      {
        bodyKg: 60,
        thresholds: [43, 65, 93, 127, 163],
      },
      {
        bodyKg: 65,
        thresholds: [49, 72, 102, 136, 174],
      },
      {
        bodyKg: 70,
        thresholds: [54, 79, 110, 145, 184],
      },
      {
        bodyKg: 75,
        thresholds: [60, 85, 117, 154, 194],
      },
      {
        bodyKg: 80,
        thresholds: [65, 92, 125, 163, 203],
      },
      {
        bodyKg: 85,
        thresholds: [70, 98, 132, 171, 213],
      },
      {
        bodyKg: 90,
        thresholds: [75, 104, 139, 179, 221],
      },
      {
        bodyKg: 95,
        thresholds: [80, 110, 145, 186, 230],
      },
      {
        bodyKg: 100,
        thresholds: [85, 115, 152, 194, 238],
      },
      {
        bodyKg: 105,
        thresholds: [90, 121, 158, 201, 246],
      },
      {
        bodyKg: 110,
        thresholds: [95, 126, 164, 208, 254],
      },
      {
        bodyKg: 115,
        thresholds: [99, 132, 170, 214, 261],
      },
      {
        bodyKg: 120,
        thresholds: [104, 137, 176, 221, 268],
      },
      {
        bodyKg: 125,
        thresholds: [108, 142, 182, 227, 275],
      },
      {
        bodyKg: 130,
        thresholds: [112, 147, 188, 233, 282],
      },
      {
        bodyKg: 135,
        thresholds: [116, 151, 193, 240, 289],
      },
      {
        bodyKg: 140,
        thresholds: [121, 156, 198, 245, 295],
      },
    ],
  },
  {
    source: 'https://strengthlevel.com/strength-standards/romanian-deadlift/kg',
    version: 'sl-2026-12-17',
    exerciseId: 'rdl',
    sex: 'female',
    metric: 'e1rmKg',
    rows: [
      {
        bodyKg: 40,
        thresholds: [23, 37, 55, 77, 101],
      },
      {
        bodyKg: 45,
        thresholds: [25, 40, 58, 81, 105],
      },
      {
        bodyKg: 50,
        thresholds: [27, 42, 61, 84, 109],
      },
      {
        bodyKg: 55,
        thresholds: [29, 44, 64, 87, 113],
      },
      {
        bodyKg: 60,
        thresholds: [31, 47, 67, 90, 116],
      },
      {
        bodyKg: 65,
        thresholds: [32, 49, 69, 93, 119],
      },
      {
        bodyKg: 70,
        thresholds: [34, 51, 71, 96, 122],
      },
      {
        bodyKg: 75,
        thresholds: [36, 52, 73, 98, 125],
      },
      {
        bodyKg: 80,
        thresholds: [37, 54, 75, 100, 128],
      },
      {
        bodyKg: 85,
        thresholds: [38, 56, 77, 103, 130],
      },
      {
        bodyKg: 90,
        thresholds: [40, 57, 79, 105, 132],
      },
      {
        bodyKg: 95,
        thresholds: [41, 59, 81, 107, 135],
      },
      {
        bodyKg: 100,
        thresholds: [42, 60, 83, 109, 137],
      },
      {
        bodyKg: 105,
        thresholds: [43, 62, 84, 111, 139],
      },
      {
        bodyKg: 110,
        thresholds: [44, 63, 86, 112, 141],
      },
      {
        bodyKg: 115,
        thresholds: [45, 64, 87, 114, 143],
      },
      {
        bodyKg: 120,
        thresholds: [46, 65, 89, 116, 145],
      },
    ],
  },
  {
    source: 'https://strengthlevel.com/strength-standards/bent-over-row/kg',
    version: 'sl-2026-12-17',
    exerciseId: 'row',
    sex: 'male',
    metric: 'e1rmKg',
    rows: [
      {
        bodyKg: 50,
        thresholds: [23, 36, 52, 72, 94],
      },
      {
        bodyKg: 55,
        thresholds: [27, 41, 59, 80, 103],
      },
      {
        bodyKg: 60,
        thresholds: [31, 46, 65, 87, 111],
      },
      {
        bodyKg: 65,
        thresholds: [36, 51, 71, 94, 119],
      },
      {
        bodyKg: 70,
        thresholds: [40, 56, 77, 101, 127],
      },
      {
        bodyKg: 75,
        thresholds: [44, 61, 83, 107, 134],
      },
      {
        bodyKg: 80,
        thresholds: [48, 66, 88, 114, 141],
      },
      {
        bodyKg: 85,
        thresholds: [52, 71, 93, 120, 147],
      },
      {
        bodyKg: 90,
        thresholds: [56, 75, 99, 125, 154],
      },
      {
        bodyKg: 95,
        thresholds: [59, 79, 104, 131, 160],
      },
      {
        bodyKg: 100,
        thresholds: [63, 84, 108, 136, 166],
      },
      {
        bodyKg: 105,
        thresholds: [67, 88, 113, 142, 172],
      },
      {
        bodyKg: 110,
        thresholds: [70, 92, 118, 147, 178],
      },
      {
        bodyKg: 115,
        thresholds: [74, 96, 122, 152, 183],
      },
      {
        bodyKg: 120,
        thresholds: [77, 100, 127, 157, 188],
      },
      {
        bodyKg: 125,
        thresholds: [80, 103, 131, 161, 194],
      },
      {
        bodyKg: 130,
        thresholds: [84, 107, 135, 166, 199],
      },
      {
        bodyKg: 135,
        thresholds: [87, 111, 139, 170, 203],
      },
      {
        bodyKg: 140,
        thresholds: [90, 114, 143, 175, 208],
      },
    ],
  },
  {
    source: 'https://strengthlevel.com/strength-standards/bent-over-row/kg',
    version: 'sl-2026-12-17',
    exerciseId: 'row',
    sex: 'female',
    metric: 'e1rmKg',
    rows: [
      {
        bodyKg: 40,
        thresholds: [12, 21, 33, 48, 65],
      },
      {
        bodyKg: 45,
        thresholds: [14, 23, 36, 51, 69],
      },
      {
        bodyKg: 50,
        thresholds: [15, 25, 38, 54, 72],
      },
      {
        bodyKg: 55,
        thresholds: [17, 27, 41, 57, 75],
      },
      {
        bodyKg: 60,
        thresholds: [18, 29, 43, 59, 78],
      },
      {
        bodyKg: 65,
        thresholds: [19, 30, 44, 62, 80],
      },
      {
        bodyKg: 70,
        thresholds: [20, 32, 46, 64, 83],
      },
      {
        bodyKg: 75,
        thresholds: [22, 33, 48, 66, 85],
      },
      {
        bodyKg: 80,
        thresholds: [23, 35, 50, 68, 87],
      },
      {
        bodyKg: 85,
        thresholds: [24, 36, 51, 69, 89],
      },
      {
        bodyKg: 90,
        thresholds: [25, 37, 53, 71, 91],
      },
      {
        bodyKg: 95,
        thresholds: [26, 38, 54, 73, 93],
      },
      {
        bodyKg: 100,
        thresholds: [27, 40, 56, 74, 95],
      },
      {
        bodyKg: 105,
        thresholds: [28, 41, 57, 76, 97],
      },
      {
        bodyKg: 110,
        thresholds: [29, 42, 58, 78, 99],
      },
      {
        bodyKg: 115,
        thresholds: [29, 43, 60, 79, 100],
      },
      {
        bodyKg: 120,
        thresholds: [30, 44, 61, 80, 102],
      },
    ],
  },
  {
    source: 'https://strengthlevel.com/strength-standards/barbell-curl/kg',
    version: 'sl-2026-12-17',
    exerciseId: 'curl',
    sex: 'male',
    metric: 'e1rmKg',
    rows: [
      {
        bodyKg: 50,
        thresholds: [11, 19, 30, 43, 58],
      },
      {
        bodyKg: 55,
        thresholds: [13, 22, 33, 47, 62],
      },
      {
        bodyKg: 60,
        thresholds: [15, 24, 36, 50, 66],
      },
      {
        bodyKg: 65,
        thresholds: [17, 26, 39, 54, 70],
      },
      {
        bodyKg: 70,
        thresholds: [18, 28, 41, 57, 74],
      },
      {
        bodyKg: 75,
        thresholds: [20, 31, 44, 60, 77],
      },
      {
        bodyKg: 80,
        thresholds: [22, 33, 46, 63, 80],
      },
      {
        bodyKg: 85,
        thresholds: [23, 35, 49, 65, 84],
      },
      {
        bodyKg: 90,
        thresholds: [25, 36, 51, 68, 87],
      },
      {
        bodyKg: 95,
        thresholds: [26, 38, 53, 71, 89],
      },
      {
        bodyKg: 100,
        thresholds: [28, 40, 55, 73, 92],
      },
      {
        bodyKg: 105,
        thresholds: [29, 42, 57, 75, 95],
      },
      {
        bodyKg: 110,
        thresholds: [31, 44, 60, 78, 97],
      },
      {
        bodyKg: 115,
        thresholds: [32, 45, 61, 80, 100],
      },
      {
        bodyKg: 120,
        thresholds: [34, 47, 63, 82, 102],
      },
      {
        bodyKg: 125,
        thresholds: [35, 49, 65, 84, 105],
      },
      {
        bodyKg: 130,
        thresholds: [36, 50, 67, 86, 107],
      },
      {
        bodyKg: 135,
        thresholds: [38, 52, 69, 88, 109],
      },
      {
        bodyKg: 140,
        thresholds: [39, 53, 71, 90, 111],
      },
    ],
  },
  {
    source: 'https://strengthlevel.com/strength-standards/barbell-curl/kg',
    version: 'sl-2026-12-17',
    exerciseId: 'curl',
    sex: 'female',
    metric: 'e1rmKg',
    rows: [
      {
        bodyKg: 40,
        thresholds: [4, 10, 17, 27, 38],
      },
      {
        bodyKg: 45,
        thresholds: [5, 11, 19, 29, 41],
      },
      {
        bodyKg: 50,
        thresholds: [6, 12, 20, 31, 43],
      },
      {
        bodyKg: 55,
        thresholds: [7, 13, 22, 33, 45],
      },
      {
        bodyKg: 60,
        thresholds: [8, 14, 23, 34, 47],
      },
      {
        bodyKg: 65,
        thresholds: [8, 15, 24, 36, 49],
      },
      {
        bodyKg: 70,
        thresholds: [9, 16, 26, 37, 51],
      },
      {
        bodyKg: 75,
        thresholds: [10, 17, 27, 39, 52],
      },
      {
        bodyKg: 80,
        thresholds: [11, 18, 28, 40, 54],
      },
      {
        bodyKg: 85,
        thresholds: [11, 19, 29, 41, 55],
      },
      {
        bodyKg: 90,
        thresholds: [12, 20, 30, 43, 57],
      },
      {
        bodyKg: 95,
        thresholds: [12, 21, 31, 44, 58],
      },
      {
        bodyKg: 100,
        thresholds: [13, 21, 32, 45, 59],
      },
      {
        bodyKg: 105,
        thresholds: [14, 22, 33, 46, 61],
      },
      {
        bodyKg: 110,
        thresholds: [14, 23, 34, 47, 62],
      },
      {
        bodyKg: 115,
        thresholds: [15, 24, 35, 48, 63],
      },
      {
        bodyKg: 120,
        thresholds: [15, 24, 36, 49, 64],
      },
    ],
  },
  {
    source: 'https://strengthlevel.com/strength-standards/sled-leg-press/kg',
    version: 'sl-2026-12-17',
    exerciseId: 'legpress',
    sex: 'male',
    metric: 'e1rmKg',
    rows: [
      {
        bodyKg: 50,
        thresholds: [51, 89, 141, 204, 275],
      },
      {
        bodyKg: 55,
        thresholds: [61, 102, 157, 223, 298],
      },
      {
        bodyKg: 60,
        thresholds: [71, 115, 173, 242, 319],
      },
      {
        bodyKg: 65,
        thresholds: [81, 127, 188, 260, 339],
      },
      {
        bodyKg: 70,
        thresholds: [90, 139, 202, 277, 359],
      },
      {
        bodyKg: 75,
        thresholds: [100, 151, 216, 293, 377],
      },
      {
        bodyKg: 80,
        thresholds: [109, 162, 230, 309, 395],
      },
      {
        bodyKg: 85,
        thresholds: [118, 173, 243, 324, 412],
      },
      {
        bodyKg: 90,
        thresholds: [127, 184, 255, 338, 429],
      },
      {
        bodyKg: 95,
        thresholds: [135, 194, 268, 353, 444],
      },
      {
        bodyKg: 100,
        thresholds: [144, 205, 280, 366, 460],
      },
      {
        bodyKg: 105,
        thresholds: [152, 214, 291, 379, 475],
      },
      {
        bodyKg: 110,
        thresholds: [160, 224, 302, 392, 489],
      },
      {
        bodyKg: 115,
        thresholds: [168, 234, 313, 405, 503],
      },
      {
        bodyKg: 120,
        thresholds: [176, 243, 324, 417, 516],
      },
      {
        bodyKg: 125,
        thresholds: [184, 252, 334, 429, 529],
      },
      {
        bodyKg: 130,
        thresholds: [191, 261, 344, 440, 542],
      },
      {
        bodyKg: 135,
        thresholds: [199, 269, 354, 451, 554],
      },
      {
        bodyKg: 140,
        thresholds: [206, 278, 364, 462, 567],
      },
    ],
  },
  {
    source: 'https://strengthlevel.com/strength-standards/sled-leg-press/kg',
    version: 'sl-2026-12-17',
    exerciseId: 'legpress',
    sex: 'female',
    metric: 'e1rmKg',
    rows: [
      {
        bodyKg: 40,
        thresholds: [28, 58, 102, 158, 223],
      },
      {
        bodyKg: 45,
        thresholds: [33, 66, 112, 171, 238],
      },
      {
        bodyKg: 50,
        thresholds: [39, 73, 122, 183, 252],
      },
      {
        bodyKg: 55,
        thresholds: [44, 81, 131, 194, 265],
      },
      {
        bodyKg: 60,
        thresholds: [49, 87, 140, 204, 277],
      },
      {
        bodyKg: 65,
        thresholds: [54, 94, 148, 214, 288],
      },
      {
        bodyKg: 70,
        thresholds: [58, 100, 155, 223, 299],
      },
      {
        bodyKg: 75,
        thresholds: [63, 106, 163, 232, 309],
      },
      {
        bodyKg: 80,
        thresholds: [67, 111, 170, 240, 319],
      },
      {
        bodyKg: 85,
        thresholds: [71, 117, 176, 248, 328],
      },
      {
        bodyKg: 90,
        thresholds: [76, 122, 183, 256, 337],
      },
      {
        bodyKg: 95,
        thresholds: [80, 127, 189, 263, 345],
      },
      {
        bodyKg: 100,
        thresholds: [83, 132, 195, 270, 353],
      },
      {
        bodyKg: 105,
        thresholds: [87, 137, 201, 277, 361],
      },
      {
        bodyKg: 110,
        thresholds: [91, 142, 206, 284, 369],
      },
      {
        bodyKg: 115,
        thresholds: [95, 146, 212, 290, 376],
      },
      {
        bodyKg: 120,
        thresholds: [98, 150, 217, 296, 383],
      },
    ],
  },
]
