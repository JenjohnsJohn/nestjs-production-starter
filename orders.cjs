class Orders {
  #items = new Map();
  create(input) {
    const {id,quantity} = input ?? {};
    if (typeof id !== 'string' || !id.trim() || !Number.isSafeInteger(quantity) || quantity<=0)
      throw new RangeError('Provide an id and positive integer quantity');
    if (this.#items.has(id.trim())) throw Error('Duplicate order');
    const order = Object.freeze({id:id.trim(),quantity});
    this.#items.set(order.id,order);
    return order;
  }
}
module.exports = Orders;
