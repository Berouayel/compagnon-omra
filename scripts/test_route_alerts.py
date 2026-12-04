import unittest
from xml.etree.ElementTree import fromstring
from route_alerts import crosses_area, traces


class RouteAlertTests(unittest.TestCase):
    def test_geometry(self):
        ring = fromstring('<area><polygon>0,0 0,1 1,1 1,0</polygon></area>')
        circle = fromstring('<area><circle>0,0 2</circle></area>')
        self.assertTrue(crosses_area([(.5,-1),(.5,2)], ring))
        self.assertTrue(crosses_area([(.4,.4),(.6,.6)], ring))
        self.assertFalse(crosses_area([(2,-1),(2,2)], ring))
        self.assertTrue(crosses_area([(0,-1),(0,1)], circle))
        self.assertFalse(crosses_area([(1,-1),(1,1)], circle))

    def test_trip_geometry(self):
        roads = traces()
        self.assertEqual(set(roads), {'medinaMakkah','medinaBadrMakkah','makkahJeddah'})
        self.assertTrue(all(len(points) > 10 for points in roads.values()))
