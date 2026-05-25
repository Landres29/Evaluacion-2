def validar(rut):
    if len(rut) == 10:
        validar=True
        return True
    else:
        validar=False   
        return False

crear_cuenta = input("¿Desea crear una cuenta? (si/no):")
if crear_cuenta.lower() == "si":
    nombre = input("Ingrese su nombre: ")
    print("nombre:", nombre)
    apellido_pat = input("Ingrese su apellido paterno: ")
    print("apellido paterno:", apellido_pat)
    apellido_mat = input("Ingrese su apellido materno: ")
    print("apellido materno:", apellido_mat)
    rut = input("Ingrese su RUT(el formato debe ser asi xxxxxxxx-x): ")
    validar(rut)
    if validar(rut):
        print("Su RUT", rut, "es valido.")
        cr_constraseña=input("Ingrese su contraseña deseada: ")


    print("RUT:", rut)
else:   
    print("No se creo una cuenta.")





