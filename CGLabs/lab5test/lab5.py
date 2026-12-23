import tkinter as tk
from tkinter import filedialog, messagebox
from PIL import Image 
#import numpy as np
from tkinter import ttk
import math
root = tk.Tk()
root.title("Chinazes")

class AffineTransformMatrix:
    def __init__(self, matrix=None):
        self.matrix = matrix or [
            [1, 0, 0],
            [0, 1, 0],
            [0, 0, 1]
        ]

    def multiply(self, other_matrix):
        result = [[0, 0, 0] for _ in range(3)]
        for i in range(3):
            for j in range(3):
                for k in range(3):
                    result[i][j] += self.matrix[i][k] * other_matrix[k][j]
        return AffineTransformMatrix(result)

    def translate(self, tx, ty):
        translation_matrix = AffineTransformMatrix([
            [1, 0, tx],
            [0, 1, ty],
            [0, 0, 1]
        ])
        return self.multiply(translation_matrix)

    def scale(self, sx, sy):
        scaling_matrix = AffineTransformMatrix([
            [sx, 0, 0],
            [0, sy, 0],
            [0, 0, 1]
        ])
        return self.multiply(scaling_matrix)

    def rotate(self, theta):
        cos_theta = math.cos(theta)
        sin_theta = math.sin(theta)
        rotation_matrix = AffineTransformMatrix([
            [cos_theta, -sin_theta, 0],
            [sin_theta, cos_theta, 0],
            [0, 0, 1]
        ])
        return self.multiply(rotation_matrix)

    def reflect(self, nx, ny):
        reflection_matrix = AffineTransformMatrix([
            [nx * nx - ny * ny, 2 * nx * ny, 0],
            [2 * nx * ny, ny * ny - nx * nx, 0],
            [0, 0, 1]
        ])
        return self.multiply(reflection_matrix)

    def invert(self):
        determinant = (
            self.matrix[0][0] * (self.matrix[1][1] * self.matrix[2][2] - self.matrix[1][2] * self.matrix[2][1]) -
            self.matrix[0][1] * (self.matrix[1][0] * self.matrix[2][2] - self.matrix[1][2] * self.matrix[2][0]) +
            self.matrix[0][2] * (self.matrix[1][0] * self.matrix[2][1] - self.matrix[1][1] * self.matrix[2][0])
        )

        if determinant == 0:
            print("Matrix is not invertible, determinant is zero.")
            return None

        inv_det = 1 / determinant

        result = [
            [(self.matrix[1][1] * self.matrix[2][2] - self.matrix[1][2] * self.matrix[2][1]) * inv_det,
             (self.matrix[0][2] * self.matrix[2][1] - self.matrix[0][1] * self.matrix[2][2]) * inv_det,
             (self.matrix[0][1] * self.matrix[1][2] - self.matrix[0][2] * self.matrix[1][1]) * inv_det],

            [(self.matrix[1][2] * self.matrix[2][0] - self.matrix[1][0] * self.matrix[2][2]) * inv_det,
             (self.matrix[0][0] * self.matrix[2][2] - self.matrix[0][2] * self.matrix[2][0]) * inv_det,
             (self.matrix[0][2] * self.matrix[1][0] - self.matrix[0][0] * self.matrix[1][2]) * inv_det],

            [(self.matrix[1][0] * self.matrix[2][1] - self.matrix[1][1] * self.matrix[2][0]) * inv_det,
             (self.matrix[0][1] * self.matrix[2][0] - self.matrix[0][0] * self.matrix[2][1]) * inv_det,
             (self.matrix[0][0] * self.matrix[1][1] - self.matrix[0][1] * self.matrix[1][0]) * inv_det]
        ]

        return AffineTransformMatrix(result)

    def apply_to_point(self, point):
        homogeneous_point = [point[0], point[1], 1]
        result = [0, 0, 0]
        for i in range(3):
            for j in range(3):
                result[i] += self.matrix[i][j] * homogeneous_point[j]
        return [result[0], result[1]]

    def translate_origin(self, tx, ty):
        translation_matrix = AffineTransformMatrix([
            [1, 0, tx],
            [0, 1, ty],
            [0, 0, 1]
        ])
        self.matrix = translation_matrix.multiply(self.matrix).matrix
style = ttk.Style()
style.configure("TButton", padding=(10, 5, 10, 5), font='Helvetica 10 bold')
style.configure("TLabel", padding=(5, 5, 5, 5), font='Helvetica 10')
# Вибір зображення
btn_open = ttk.Button(root, text="Відкрити зображення")
btn_open.pack()
# Конвертація зображення з простору кольорів RGB в XYZ
btn_convert_to_xyz = ttk.Button(root, text="Конвертувати в XYZ")
btn_convert_to_xyz.pack()
# Конвертація зображення з простору кольорів XYZ в RGB
btn_convert_to_rgb = ttk.Button(root, text="Конвертувати в RGB")
btn_convert_to_rgb.pack()
# Модифікація та збереження зображення
btn_save_image = ttk.Button(root, text="Зберегти")
btn_save_image.pack()
# Додана кнопка для перевірки збереження колірних атрибутів
btn_check_consistency = ttk.Button(root, text="Перевірити колірну послідовність")
btn_check_consistency.pack()
# Слайдер для зміни кольору
hue_slider = tk.Scale(root, from_=0, to=359, resolution=1, orient=tk.HORIZONTAL, label="Значення H (HSV)", length=300)
hue_slider.pack()
hue_slider.bind("<ButtonRelease-1>")
# Слайдер для зміни насиченості
saturation_slider = tk.Scale(root, from_=0, to=1, resolution=0.01, orient=tk.HORIZONTAL, label="Значення S (HSV)", length=300)
saturation_slider.pack()
saturation_slider.bind("<ButtonRelease-1>")
# Слайдер для зміни яскравості
value_slider = tk.Scale(root, from_=0, to=1, resolution=0.01, orient=tk.HORIZONTAL, label="Значення V (HSV)", length=300)
value_slider.pack()
value_slider.bind("<ButtonRelease-1>")
# Створення контейнера для рядка з мітками
label_frame = tk.Frame(root)
label_frame.pack()
# Додати мітки для HSV та XYZ значень в контейнер
rgb_value_label = ttk.Label(label_frame, text="RGB: (0, 0, 0)")
rgb_value_label.pack(side=tk.LEFT, padx=5)
hsv_value_label = ttk.Label(label_frame, text="HSV: (0.00, 0.00, 0.00)")
hsv_value_label.pack(side=tk.LEFT, padx=5)
xyz_value_label = ttk.Label(label_frame, text="XYZ: (0.00, 0.00, 0.00)")
xyz_value_label.pack(side=tk.LEFT, padx=5)
# Відображення зображення у просторі кольорів RGB
canvas = tk.Canvas(root, width=600, height=600, bg="white")
canvas.pack(padx=10, pady=10, side=tk.LEFT)
# Подія натискання миші на канвасі
canvas.bind("<Button-1>")
def draw_axes(canvas):
    canvas_width = canvas.winfo_width()
    canvas_height = canvas.winfo_height()

    # Draw x-axis
    canvas.create_line(0, canvas_height // 2, canvas_width, canvas_height // 2, fill="black", width=2)
    for x in range(0, canvas_width, 50):
        canvas.create_line(x, 0, x, canvas_height, fill="gray", width=1)

    # Draw y-axis
    canvas.create_line(canvas_width // 2, 0, canvas_width // 2, canvas_height, fill="black", width=2)
    for y in range(0, canvas_height, 50):
        canvas.create_line(0, y, canvas_width, y, fill="gray", width=1)
    canvas.update()

draw_axes(canvas)

root.after(0, lambda: draw_axes(canvas))
root.mainloop()