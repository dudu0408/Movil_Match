"""Pruebas funcionales de MovilMatch (login, insertar y eliminar rutas).

Requisitos:
  pip install selenium
  Apache y MySQL activos en XAMPP; base de datos movilmatch importada.

Si conservaste la carpeta superior del ZIP dentro de htdocs, ajusta BASE_URL
a http://localhost/MovilMatch_inicio_CRUD/MovilMatch/.
"""
import os
import re
from datetime import datetime

from selenium import webdriver
from selenium.webdriver.common.by import By
from selenium.webdriver.support.ui import WebDriverWait, Select
from selenium.webdriver.support import expected_conditions as EC

# Ruta según la estructura original del ZIP:
# htdocs/MovilMatch/login.html
BASE_URL = "http://localhost/MovilMatch_CRUD_corregido/"
USUARIO_ADMIN = "marpro"
CLAVE_ADMIN = "julio40y20"

CARPETA_EVIDENCIAS = "evidencias_selenium"
os.makedirs(CARPETA_EVIDENCIAS, exist_ok=True)
resultados = []
driver = None


def evidencia(nombre):
    ruta = os.path.join(CARPETA_EVIDENCIAS, nombre + ".png")
    driver.save_screenshot(ruta)
    print(f"EVIDENCIA: {ruta}")


def ejecutar_prueba(nombre, funcion):
    try:
        funcion()
        resultados.append((nombre, "APROBADA", ""))
        print(f"PRUEBA APROBADA: {nombre}")
        return True
    except Exception as error:
        detalle = f"{type(error).__name__}: {error}"
        resultados.append((nombre, "FALLIDA", detalle))
        print(f"PRUEBA FALLIDA: {nombre} | {detalle}")
        if driver:
            try:
                seguro = re.sub(r"[^A-Za-z0-9]+", "_", nombre)
                evidencia("ERROR_" + seguro)
            except Exception:
                pass
        return False


options = webdriver.ChromeOptions()
# Para ver el navegador, mantener comentada la siguiente línea.
# options.add_argument("--headless=new")

try:
    driver = webdriver.Chrome(options=options)
    wait = WebDriverWait(driver, 20)
    sesion_correcta = False
    id_ruta = None

    # PRUEBA 1: iniciar sesión con el administrador existente en la BD.
    def iniciar_sesion():
        driver.get(BASE_URL + "login.html")
        wait.until(EC.visibility_of_element_located((By.ID, "usuario"))).send_keys(USUARIO_ADMIN)
        driver.find_element(By.ID, "clave").send_keys(CLAVE_ADMIN)
        driver.find_element(By.CSS_SELECTOR, "#form-login button[type='submit']").click()
        wait.until(EC.url_contains("admin.php"))
        wait.until(EC.visibility_of_element_located((By.XPATH, "//h2[contains(., 'Bienvenido Administrador')]")))
        assert "admin.php" in driver.current_url, "No se abrió el panel de administración. Verifica que marpro tenga tipo administrador."
        evidencia("01_inicio_sesion_administrador")

    sesion_correcta = ejecutar_prueba("Iniciar sesión como administrador", iniciar_sesion)

    if sesion_correcta:
        # PRUEBA 2: insertar una ruta temporal y recuperar su ID del mensaje.
        def insertar_registro():
            wait.until(EC.element_to_be_clickable((By.CSS_SELECTOR, "button[data-accion='insertar']"))).click()
            wait.until(EC.visibility_of_element_located((By.CSS_SELECTOR, "#panel input[name='nombre']")))

            sufijo = datetime.now().strftime("%Y%m%d_%H%M%S")
            nombre_ruta = "Prueba Selenium " + sufijo
            valores = {
                "nombre": nombre_ruta,
                "precio": "23.50",
                "destino_nombre": "Destino de prueba Selenium",
            }
            for campo, valor in valores.items():
                driver.find_element(By.CSS_SELECTOR, f"#panel [name='{campo}']").send_keys(valor)

            Select(driver.find_element(By.CSS_SELECTOR, "#panel select[name='tipo']")).select_by_value("combi")
            Select(driver.find_element(By.CSS_SELECTOR, "#panel select[name='acepta_efectivo']")).select_by_value("1")
            Select(driver.find_element(By.CSS_SELECTOR, "#panel select[name='acepta_tarjeta']")).select_by_value("0")
            evidencia("02_formulario_ruta_antes_de_guardar")

            driver.find_element(By.CSS_SELECTOR, "#panel #form-insertar button[type='submit']").click()
            wait.until(EC.visibility_of_element_located((By.ID, "msg")))
            wait.until(lambda d: "Ruta guardada correctamente" in d.find_element(By.ID, "msg").text)
            texto = driver.find_element(By.ID, "msg").text
            coincidencia = re.search(r"\((R?\d+)\)", texto)
            assert coincidencia, "Se guardó, pero no se pudo recuperar el ID: " + texto
            id_ruta = coincidencia.group(1)
            evidencia("03_registro_insertado_" + id_ruta)
            return id_ruta

        # La función retorna el ID; guardarlo fuera para usarlo en la eliminación.
        caja_id = {"valor": None}
        def insertar_y_guardar_id():
            caja_id["valor"] = insertar_registro()
        insertada = ejecutar_prueba("Insertar registro en el catálogo de rutas", insertar_y_guardar_id)
        id_ruta = caja_id["valor"]

        # PRUEBA 3: buscar y eliminar únicamente la ruta temporal creada arriba.
        if insertada and id_ruta:
            def eliminar_registro():
                driver.find_element(By.CSS_SELECTOR, "button[data-accion='eliminar']").click()
                campo_id = wait.until(EC.visibility_of_element_located((By.ID, "q-id")))
                campo_id.send_keys(id_ruta)
                driver.find_element(By.CSS_SELECTOR, "#form-id button[type='submit']").click()
                wait.until(EC.visibility_of_element_located((By.ID, "btn-borrar")))
                evidencia("04_registro_encontrado_antes_de_eliminar")

                driver.find_element(By.ID, "btn-borrar").click()
                wait.until(EC.visibility_of_element_located((By.ID, "dlg-borrar")))
                driver.find_element(By.ID, "borrar-ok").click()
                wait.until(lambda d: "Ruta eliminada correctamente" in d.find_element(By.ID, "msg").text)
                evidencia("05_confirmacion_eliminacion")

                # Comprobación funcional: buscar de nuevo el mismo ID.
                campo_id = wait.until(EC.visibility_of_element_located((By.ID, "q-id")))
                campo_id.send_keys(id_ruta)
                driver.find_element(By.CSS_SELECTOR, "#form-id button[type='submit']").click()
                wait.until(lambda d: "No se encontró ninguna ruta" in d.find_element(By.ID, "msg").text)
                evidencia("06_comprobacion_registro_ya_no_existe")

            ejecutar_prueba("Eliminar el registro insertado", eliminar_registro)
        else:
            resultados.append(("Eliminar el registro insertado", "NO EJECUTADA", "Falló la inserción o no se obtuvo el ID."))
            print("PRUEBA NO EJECUTADA: Eliminar el registro insertado")
    else:
        resultados.append(("Insertar registro en el catálogo de rutas", "NO EJECUTADA", "No se pudo iniciar sesión."))
        resultados.append(("Eliminar el registro insertado", "NO EJECUTADA", "No se pudo iniciar sesión."))

except Exception as error_general:
    resultados.append(("Ejecución del navegador", "FALLIDA", f"{type(error_general).__name__}: {error_general}"))
    print("ERROR GENERAL:", error_general)
finally:
    # Guardar el reporte incluso si una prueba falla.
    ruta_reporte = os.path.join(CARPETA_EVIDENCIAS, "reporte_resultados.txt")
    with open(ruta_reporte, "w", encoding="utf-8") as archivo:
        archivo.write("REPORTE DE PRUEBAS FUNCIONALES - MOVILMATCH\n")
        archivo.write("Herramienta: Selenium WebDriver + Python\n")
        archivo.write(f"Fecha: {datetime.now().strftime('%d/%m/%Y %H:%M:%S')}\n")
        archivo.write(f"Usuario administrador probado: {USUARIO_ADMIN}\n\n")
        for nombre, estado, detalle in resultados:
            archivo.write(f"{estado}: {nombre}\n")
            if detalle:
                archivo.write(f"Detalle: {detalle}\n")
            archivo.write("\n")

    print("\nRESUMEN DE PRUEBAS")
    for nombre, estado, detalle in resultados:
        print(f"{estado}: {nombre}" + (f" - {detalle}" if detalle else ""))
    print(f"\nReporte guardado en: {ruta_reporte}")
    if driver:
        driver.quit()
