package model;

public class Producto {
    private int id;
    private String nombre;
    private double precio;
    private int idTipo;

    public Producto(){}
    public Producto(int id,String nombre,double precio,int idTipo){
        this.id=id;this.nombre=nombre;this.precio=precio;this.idTipo=idTipo;
    }
    public int getId(){return id;}
    public void setId(int id){this.id=id;}
    public String getNombre(){return nombre;}
    public void setNombre(String n){this.nombre=n;}
    public double getPrecio(){return precio;}
    public void setPrecio(double p){this.precio=p;}
    public int getIdTipo(){return idTipo;}
    public void setIdTipo(int t){this.idTipo=t;}
}
