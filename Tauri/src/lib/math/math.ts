// src/lib/math/mat3.ts
export type Mat3 = [
    number, number, number,
    number, number, number,
    number, number, number
];
export interface Point2D { x: number; y: number; }
/**
* TODO: Реализуйте функции в этом файле.
* ВАЖНО: придерживайтесь row-major раскладки:
* [ m00, m01, m02, m10, m11, m12, m20, m21, m22 ]
*/

export const EPS = 1e-10;
export const mat3 = {
    identity(): Mat3 {
        return [1, 0, 0, 0, 1, 0, 0, 0, 1];
    },
    multiply(a: Mat3, b: Mat3): Mat3 {
        const result: Mat3 = [0, 0, 0, 0, 0, 0, 0, 0, 0];

        for (let r = 0; r < 3; r++) { // Проход по строкам матрицы A
            for (let c = 0; c < 3; c++) { // Проход по столбцам матрицы B
                let sum = 0;
                for (let k = 0; k < 3; k++) { // "Внутренний" индекс для скалярного 
                    // a[r * 3 + k] — элементы строки r в матрице a
                    // b[k * 3 + c] — элементы столбца c в матрице b
                    sum += a[r * 3 + k] * b[k * 3 + c];
                }
                result[r * 3 + c] = sum;
            }
        }
        return result;
        throw new Error("Not implemented");
    },
    translate(tx: number, ty: number): Mat3 {
        return [
            1, 0, tx, // row 0: x' = 1*x + 0*y + tx
            0, 1, ty, // row 1: y' = 0*x + 1*y + ty
            0, 0, 1 // row 2: техническая строка
        ];

    },
    scale(sx: number, sy: number): Mat3 {
        return [
            sx, 0, 0, // Строка 0: меняем только X
            0, sy, 0, // Строка 1: меняем только Y
            0, 0, 1 // Техническая строка
        ];

    },
    rotate(rad: number): Mat3 {
        // TODO: используйте Math.cos, Math.sin
        const c = Math.cos(rad);
        const s = Math.sin(rad);
        return [
            c, -s, 0, 
            s, c, 0, 
            0, 0, 1 
        ];

        throw new Error("Not implemented");
    },
    fromTransform(
        tx: number,
        ty: number,
        rotationRad: number,
        sx: number,
        sy: number
    ): Mat3 {
        const t = mat3.translate(tx, ty);
        const r = mat3.rotate(rotationRad);
        const s = mat3.scale(sx, sy);
        const tr = mat3.multiply(t, r);
        return mat3.multiply(tr, s);

        // TODO: собрать M = T * R * S
        throw new Error("Not implemented");
    },
    transformPoint(m: Mat3, x: number, y: number): Point2D {
        // TODO: вернуть {x:..., y:...}
        return {
            x: m[0] * x + m[1] * y + m[2],
            y: m[3] * x + m[4] * y + m[5]
        }
        throw new Error("Not implemented");
    },
    invert(m: Mat3): Mat3 | null {
        // TODO: инверсия для аффинной матрицы (нижняя строка 0,0,1)
        const a = m[0], b = m[1], tx = m[2];
        const c = m[3], d = m[4], ty = m[5];
        const det = a * d - b * c;
        if (Math.abs(det) < 1e-10) {
            return null;
        }
        const invDet = 1.0 / det;
        return [
            d * invDet, // Новый 'a'
            -b * invDet, // Новый 'b'
            (b * ty - d * tx) * invDet, // Новая трансляция X
            -c * invDet, // Новый 'c'
            a * invDet, // Новый 'd'
            (c * tx - a * ty) * invDet, // Новая трансляция Y
            0, 0, 1 // Техническая строка
        ];
        throw new Error("Not implemented");
    }
};